import { userRepository } from "../repositories/user.repository";
import { ValidationError } from "../errors";
import { auditService } from "./audit.service";
import { AddressInput } from "../validation/address.schema";

export const profileService = {
  getProfile: async (userId: string) => {
    return userRepository.getProfileById(userId);
  },

  updateProfile: async (userId: string, name: string) => {
    const profile = await userRepository.updateProfile(userId, { name });
    await auditService.logAction("PROFILE_UPDATED", userId, { name });
    return profile;
  },

  getAddresses: async (userId: string) => {
    return userRepository.getAddressesByUserId(userId);
  },

  addAddress: async (userId: string, data: AddressInput) => {
    if (data.is_default) {
      await userRepository.clearDefaultAddress(userId);
    }
    
    // Check if it is the first address, auto default it
    const addresses = await userRepository.getAddressesByUserId(userId);
    const isDefault = addresses.length === 0 ? true : data.is_default;

    const address = await userRepository.createAddress({
      user_id: userId,
      name: data.name,
      phone: data.phone,
      flat: data.flat,
      street: data.street,
      area: data.area,
      city: data.city,
      state: data.state,
      country: data.country,
      pin_code: data.pin_code,
      is_default: isDefault,
      gst_number: data.gst_number || null,
    });

    await auditService.logAction("ADDRESS_ADDED", userId, { address_id: address.id });
    return address;
  },

  updateAddress: async (userId: string, addressId: string, data: AddressInput) => {
    const address = await userRepository.getAddressById(addressId);
    if (!address || address.user_id !== userId) {
      throw new ValidationError("Address not found or unauthorized");
    }

    if (data.is_default && !address.is_default) {
      await userRepository.clearDefaultAddress(userId);
    }

    const updated = await userRepository.updateAddress(addressId, {
      name: data.name,
      phone: data.phone,
      flat: data.flat,
      street: data.street,
      area: data.area,
      city: data.city,
      state: data.state,
      country: data.country,
      pin_code: data.pin_code,
      is_default: data.is_default,
      gst_number: data.gst_number || null,
    });

    await auditService.logAction("ADDRESS_UPDATED", userId, { address_id: addressId });
    return updated;
  },

  deleteAddress: async (userId: string, addressId: string) => {
    const address = await userRepository.getAddressById(addressId);
    if (!address || address.user_id !== userId) {
      throw new ValidationError("Address not found or unauthorized");
    }

    await userRepository.deleteAddress(addressId);

    // If default address was deleted, set default to the next available address
    if (address.is_default) {
      const addresses = await userRepository.getAddressesByUserId(userId);
      if (addresses.length > 0) {
        await userRepository.updateAddress(addresses[0].id, { is_default: true });
      }
    }

    await auditService.logAction("ADDRESS_DELETED", userId, { address_id: addressId });
  }
};

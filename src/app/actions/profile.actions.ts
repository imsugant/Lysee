"use server";

import { profileService } from "@/lib/services/profile.service";
import { requireUser } from "@/lib/auth.guard";
import { addressSchema, AddressInput } from "@/lib/validation/address.schema";
import { profileSchema } from "@/lib/validation/profile.schema";
import { revalidatePath } from "next/cache";

export async function updateProfileAction(formData: { name: string; email: string }) {
  try {
    const user = await requireUser();
    const validated = profileSchema.parse(formData);
    const updated = await profileService.updateProfile(user.id, validated.name || "");
    revalidatePath("/account");
    return { success: true, data: updated };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Profile update failed",
    };
  }
}

export async function addAddressAction(addressData: AddressInput) {
  try {
    const user = await requireUser();
    const validated = addressSchema.parse(addressData);
    const address = await profileService.addAddress(user.id, validated);
    revalidatePath("/account");
    return { success: true, data: address };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Creating address failed",
    };
  }
}

export async function updateAddressAction(addressId: string, addressData: AddressInput) {
  try {
    const user = await requireUser();
    const validated = addressSchema.parse(addressData);
    const address = await profileService.updateAddress(user.id, addressId, validated);
    revalidatePath("/account");
    return { success: true, data: address };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Updating address failed",
    };
  }
}

export async function deleteAddressAction(addressId: string) {
  try {
    const user = await requireUser();
    await profileService.deleteAddress(user.id, addressId);
    revalidatePath("/account");
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Deleting address failed",
    };
  }
}

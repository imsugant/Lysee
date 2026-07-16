"use client";

import React from "react";
import { Provider } from "react-redux";
import { makeStore } from "../lib/store";

type Props = {
  children: React.ReactNode;
};

const Providers = ({ children }: Props) => {
  const [store] = React.useState(() => makeStore().store);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
};

export default Providers;

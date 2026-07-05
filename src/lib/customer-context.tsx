"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import { Customer, customers } from "@/data/customers";

interface CustomerContextType {
  customer: Customer;
  setCustomerId: (id: string) => void;
  allCustomers: Customer[];
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [customerId, setCustomerId] = useState("cust-001");
  const customer = customers.find((c) => c.id === customerId) || customers[0];
  return (
    <CustomerContext.Provider value={{ customer, setCustomerId, allCustomers: customers }}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  const context = useContext(CustomerContext);
  if (!context) throw new Error("useCustomer must be used within CustomerProvider");
  return context;
}

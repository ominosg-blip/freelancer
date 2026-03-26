"use client";

import { useState } from "react";
import { updateOrderStatus } from "./actions";

export default function StatusDropdown({ 
  orderId, 
  currentStatus 
}: { 
  orderId: string, 
  currentStatus: string 
}) {
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value;
    setIsUpdating(true);
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error(error);
      alert("Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <select
      value={currentStatus}
      onChange={handleChange}
      disabled={isUpdating}
      className={`text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border-none outline-none cursor-pointer ${
        currentStatus === 'pending' ? 'bg-amber-100 text-amber-700' :
        currentStatus === 'in_progress' ? 'bg-blue-100 text-blue-700' :
        currentStatus === 'completed' ? 'bg-teal-100 text-teal-700' :
        'bg-stone-100 text-stone-700'
      } ${isUpdating ? 'opacity-50' : ''}`}
    >
      <option value="pending">Pending</option>
      <option value="in_progress">In Progress</option>
      <option value="delivered">Delivered</option>
      <option value="completed">Completed</option>
      <option value="cancelled">Cancelled</option>
    </select>
  );
}
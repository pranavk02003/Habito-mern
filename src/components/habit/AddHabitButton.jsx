import React, { useState } from "react";
import AddHabitModal from "./AddHabitModal";

const AddHabitButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
       className="fixed bottom-24 right-6 bg-orange-500 text-white w-14 h-14 rounded-full shadow-lg hover:bg-orange-600 hover:scale-110 transition flex items-center justify-center text-2xl"
      >
        + 
      </button>

      <AddHabitModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default AddHabitButton;
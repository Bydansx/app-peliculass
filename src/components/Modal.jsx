import React from 'react';

export default function Modal({isOpen, onClose}) {

    return (
        <div>

            {
                isOpen && (
                    <div className="fixed inset-0 flex items-center justify-center ">
                        <div className="min-w-md bg-black/75 p-100 rounded-2xl text-white">
                            <h1>Modal</h1>
                            <button onClick={onClose}>Cerrar</button>
                        </div>
                    </div>
                )
            }

        </div>
    )
}
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useActorContext } from "@/shared/store/ActorContext";
import { Actor } from "../models/actor.model";

interface ActorFormProps {
    actorToEdit?: Actor;
}

export const ActorForm: React.FC<ActorFormProps> = ({ actorToEdit }) => {
    const router = useRouter();
    const { addActor, updateActor } = useActorContext();

    const [formData, setFormData] = useState({
        name: "",
        photo: "",
        nationality: "",
        birthDate: "",
        biography: "",
    });

    useEffect(() => {
        if (actorToEdit) {
            setFormData({
                name: actorToEdit.name || "",
                photo: actorToEdit.photo || "",
                nationality: actorToEdit.nationality || "",
                birthDate: actorToEdit.birthDate || "",
                biography: actorToEdit.biography || "",
            });
        }
    }, [actorToEdit]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (actorToEdit) {
            updateActor({ ...actorToEdit, ...formData });
        } else {
            addActor(formData);
        }
        router.push("/actors");
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm">
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Nombre</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ej. Keanu Reeves"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">URL de Fotografía</label>
                    <input
                        type="url"
                        name="photo"
                        value={formData.photo}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://ejemplo.com/foto.jpg"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Nacionalidad</label>
                        <input
                            type="text"
                            name="nationality"
                            value={formData.nationality}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Ej. Canadiense"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Fecha de Nacimiento</label>
                        <input
                            type="date"
                            name="birthDate"
                            value={formData.birthDate}
                            onChange={handleChange}
                            className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Biografía</label>
                    <textarea
                        name="biography"
                        value={formData.biography}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        placeholder="Breve biografía del actor..."
                    />
                </div>

                <div className="pt-4 flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => router.push("/actors")}
                        className="px-6 py-2 rounded-lg font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2 rounded-lg font-medium bg-black dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity"
                    >
                        {actorToEdit ? "Guardar Cambios" : "Crear Actor"}
                    </button>
                </div>
            </div>
        </form>
    );
};

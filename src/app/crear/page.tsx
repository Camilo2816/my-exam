import { ActorForm } from "@/modules/actors/ui/ActorForm";

export const metadata = {
    title: "Crear Actor | My App",
    description: "Añadir un nuevo actor",
};

export default function CrearActorPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 md:p-16 font-sans">
            <div className="max-w-3xl mx-auto">
                <header className="mb-10 text-center md:text-left">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
                        Añadir Nuevo Actor
                    </h1>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        Completa el formulario para registrar un nuevo actor en el sistema.
                    </p>
                </header>

                <ActorForm />
            </div>
        </div>
    );
}

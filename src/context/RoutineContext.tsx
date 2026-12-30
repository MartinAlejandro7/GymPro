import React, { createContext, useContext, useState } from "react";

export type Routine = {
    id: string;
    name: string;
    muscleGroup: string;
    duration: number;
    createdAt: string;
};


type RoutineContextType = {
    routines: Routine[];
    addRoutine: (name: string, muscleGroup: string, duration: number) => void;
    updateRoutine: (id: string, name: string, muscleGroup: string, duration: number) => void;
    deleteRoutine: (id: string) => void;
};


const RoutineContext = createContext<RoutineContextType | undefined>(undefined);


export const RoutineProvider = ({ children }: { children: React.ReactNode }) => {

   
    const [routines, setRoutines] = useState<Routine[]>([
        {
            id: "1",
            name: "Pecho y Tríceps",
            muscleGroup: "Pecho",
            duration: 45,
            createdAt: new Date().toISOString()
        }
    ]);

    
    const addRoutine = (name: string, muscleGroup: string, duration: number) => {
        const newRoutine: Routine = {
            id: Date.now().toString(),
            name,
            muscleGroup,
            duration: Number(duration),
            createdAt: new Date().toISOString()
        };

        setRoutines([...routines, newRoutine]);
    };

    
    const updateRoutine = (id: string, name: string, muscleGroup: string, duration: number) => {
        const updatedRoutines = routines.map((routine) =>
            routine.id === id
                ? { ...routine, name, muscleGroup, duration: Number(duration) }
                : routine
        );

        setRoutines(updatedRoutines);
    };

   
    const deleteRoutine = (id: string) => {
        const filteredRoutines = routines.filter(
            (routine) => routine.id !== id
        );

        setRoutines(filteredRoutines);
    };

  
    return (
        <RoutineContext.Provider
            value={{
                routines,
                addRoutine,
                updateRoutine,
                deleteRoutine
            }}
        >
            {children}
        </RoutineContext.Provider>
    );
};


export const useRoutines = () => {
    const context = useContext(RoutineContext);

    if (!context) {
        throw new Error("useRoutines debe utilizarse dentro de RoutineProvider");
    }

    return context;
};

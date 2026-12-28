// The 'never' type in TypeScript represents values that never occur.
// It is often used as the return type for functions that always throw an error or never finish executing.
// O tipo 'never' em TypeScript representa valores que nunca ocorrem.
// Ele é frequentemente usado como tipo de retorno para funções que sempre lançam um erro ou nunca terminam de executar.

function throwError(message: string): never {
    throw new Error(message);
}

function infiniteLoop(): never {
    while (true) {
        // Loop forever
    }
}

// Example usage:
try {
    throwError('This function always throws an error');
} catch (e) {
    console.error(e);
}

//


export function CreateError(): never{
    throw new Error('This function always throws an error');
}

CreateError()
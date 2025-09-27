export const fetchBigData = async (): Promise<{ id: string; name: string }[]> => {
    // Генерируем 1 миллион строк
    const data = Array.from({ length: 1_000_000 }, (_, i) => ({
        id: `id-${i}`,
        name: `Name ${i}`,
    }));

    return new Promise((resolve) => {
        setTimeout(() => resolve(data), 500);
    });
};

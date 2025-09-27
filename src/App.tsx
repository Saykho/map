import { useEffect, useState } from 'react';
import { fetchBigData } from "./mockApi.ts";

type Item = {
    id: string;
    name: string;
};

function App() {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<Item | null>(null);
    const [loading, setLoading] = useState(true);
    const [searched, setSearched] = useState(false);

    const [nameMap, setNameMap] = useState<Map<string, Item>>(new Map());

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchBigData();
            const map = new Map<string, Item>();

            for (const item of data) {
                map.set(item.name.toLowerCase(), item);
            }

            setNameMap(map);
            setLoading(false);
        };

        loadData();
    }, []);

    const handleSearch = () => {
        const q = query.trim().toLowerCase();

        if (!q) {
            setResult(null);
            setSearched(false);
            return;
        }

        const item = nameMap.get(q) || null;
        setResult(item);
        setSearched(true);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h2>Поиск по имени (точное совпадение)</h2>

            {loading ? (
                <p>Загрузка данных...</p>
            ) : (
                <>
                    <input
                        type="text"
                        placeholder="Введите имя, например Name 12345"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ padding: '0.5rem', width: '300px', marginRight: '1rem' }}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <button onClick={handleSearch} style={{ padding: '0.5rem 1rem' }}>
                        Поиск
                    </button>

                    <div style={{ marginTop: '1rem' }}>
                        {searched && (
                            result ? (
                                <div>
                                    <h3>Результат:</h3>
                                    <p><strong>ID:</strong> {result.id}</p>
                                    <p><strong>Name:</strong> {result.name}</p>
                                </div>
                            ) : (
                                <p>Ничего не найдено.</p>
                            )
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default App;

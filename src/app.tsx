import { useState, useMemo } from 'react';
import { commerceData, type ICommerce } from './data/commerce';
import { CommerceCard } from './components/index';
import { SearchBar } from './components/index';

const filterCommerces = (data: ICommerce[], term: string): ICommerce[] => {
    if (!term) {
        return data;
    }

    const lowerCaseSearchTerm = term.toLowerCase();
   
    return data.filter(commerce => {
        const searchPool = `${commerce.name} ${commerce.category} ${commerce.description} ${commerce.tags} ${commerce.address}`.toLowerCase();
        
        return searchPool.includes(lowerCaseSearchTerm);
    });
};

export const App = () => {
    const [searchTerm, setSearchTerm] = useState<string>('');

    const filteredCommerces = useMemo(() => {
        return filterCommerces(commerceData, searchTerm);
    }, [searchTerm]);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
            <header className="bg-green-600 text-white p-6 text-center shadow-lg">
                <h1 className="text-3xl font-bold">🛒 Conecta Local</h1>
                <p className="text-sm mt-1 opacity-90">Ache o que você precisa no comércio do seu bairro! | ODS 8</p>
            </header>

            <main className="flex-grow max-w-7xl w-full mx-auto py-10 px-4 sm:px-6 lg:px-8">
                {/* Search Bar (Feature F2) */}
                <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

                {/* Lista de Comércios (Feature F1) */}
                <div className="flex flex-wrap justify-center gap-6">
                    {filteredCommerces.length > 0 ? (
                        filteredCommerces.map(commerce => (
                            <CommerceCard key={commerce.id} commerce={commerce} />
                        ))
                    ) : (
                        // Mensagem de Sem Resultado (Feature F7)
                        <div className="w-full text-center p-8 bg-white rounded-lg shadow-md mt-10">
                            <p className="text-xl text-gray-500">Nenhum resultado encontrado para "{searchTerm}".</p>
                            <p className="text-gray-400 mt-2">Tente buscar por categorias ou serviços gerais.</p>
                        </div>
                    )}
                </div>
            </main>

            <footer className="bg-gray-800 text-white p-4 text-center text-xs">
                <p>Projeto de Extensão ADS - Fortalecendo a ODS 8 | Solução de Baixo Custo &copy; 2025</p>
            </footer>
        </div>
    );
};
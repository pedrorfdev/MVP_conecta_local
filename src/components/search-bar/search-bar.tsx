import { Search } from 'lucide-react'; 

interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
}

export const SearchBar = ({ searchTerm, onSearchChange }: SearchBarProps) => {
    return (
        <div className="w-full mb-10 px-4">
            <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Buscar por produto, nome ou serviço (Ex: pão integral, eletricista)..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 text-lg border border-gray-200 rounded-full focus:ring-green-500 focus:border-green-500 transition-all duration-300 shadow-sm"
                />
            </div>
        </div>
    );
};
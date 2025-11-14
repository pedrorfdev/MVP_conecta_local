import type { ICommerce } from '../../data/commerce';
import { Phone, MapPin, Tag } from 'lucide-react';

interface CommerceCardProps {
    commerce: ICommerce;
}

export const CommerceCard = ({ commerce }: CommerceCardProps) => {
    const whatsappUrl = `https://wa.me/${commerce.whatsappLink}`;
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full max-w-sm">
            <h3 className="text-2xl font-semibold text-green-700 mb-1 border-b border-gray-100 pb-2">
                {commerce.name}
            </h3>
            
            <p className="text-xs text-gray-500 uppercase flex items-center mb-4">
                <Tag className="w-3 h-3 mr-1" /> {commerce.category}
            </p>
            
            <div className="space-y-3 text-gray-700">
                <p className="text-sm">{commerce.description}</p>
                
                <p className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-medium">Endereço:</span> {commerce.address}
                </p>
                
                <p className="flex items-center text-sm">
                    <Phone className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="font-medium">Contato:</span> {commerce.contact}
                </p>
            </div>

            {/* Botão de Contato Rápido (Feature F3) */}
            <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-5 inline-flex items-center justify-center w-full py-3 px-4 text-white font-bold bg-green-500 hover:bg-green-600 rounded-lg transition-colors duration-300 shadow-md"
            >
                Falar no WhatsApp
            </a>
        </div>
    );
};
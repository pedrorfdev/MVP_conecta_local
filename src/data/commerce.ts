export interface ICommerce {
    id: number;
    name: string;
    category: string;
    address: string;
    contact: string;
    whatsappLink: string;
    description: string;
    tags: string;
}

export const commerceData: ICommerce[] = [
    {
        id: 101,
        name: "Padaria Sabor do Pão",
        category: "Alimentação",
        address: "Rua das Flores, 123",
        contact: "(99) 91234-5678",
        whatsappLink: "5599912345678",
        description: "Pães frescos, bolos caseiros, e pão integral. Abrimos às 6h.",
        tags: "pão integral bolo café doces salgados padaria"
    },
    {
        id: 102,
        name: "Elétrica do João",
        category: "Serviços",
        address: "Av. Principal, 456 - Bairro Novo",
        contact: "(99) 98765-4321",
        whatsappLink: "5599987654321",
        description: "Instalações elétricas residenciais, reparos e manutenção. Atendimento rápido.",
        tags: "eletricista reparos manutenção residencial"
    },
    {
        id: 103,
        name: "Bazar da Vó Lúcia",
        category: "Varejo",
        address: "Rua da Paz, 789",
        contact: "(99) 95555-1122",
        whatsappLink: "5599955551122",
        description: "Presentes, utilidades domésticas, e material escolar. Temos cartões.",
        tags: "presentes brinquedos material escolar papelaria utilidades bazar"
    },
    {
        id: 104,
        name: "Salão Estilo Livre",
        category: "Beleza",
        address: "Rua Central, 101",
        contact: "(99) 93333-2211",
        whatsappLink: "5599933332211",
        description: "Cortes masculinos e femininos, manicure e pedicure. Agende seu horário!",
        tags: "cabeleireiro corte cabelo manicure pedicure salão beleza"
    },
    // Adicione mais 5-7 comércios fictícios aqui para enriquecer a demonstração:
    {
        id: 105,
        name: "Farmácia Boa Saúde",
        category: "Saúde",
        address: "Av. Principal, 500",
        contact: "(99) 96666-7788",
        whatsappLink: "5599966667788",
        description: "Medicamentos, produtos de higiene e vacinas. Entrega rápida.",
        tags: "farmacia remedios saude vacinas entrega"
    },
    {
        id: 106,
        name: "Pet Shop Amigo Fiel",
        category: "Serviços",
        address: "Rua dos Animais, 40",
        contact: "(99) 91111-0000",
        whatsappLink: "5599911110000",
        description: "Rações, banho e tosa, e acessórios para cães e gatos.",
        tags: "pet shop ração banho tosa cachorro gato"
    },
];
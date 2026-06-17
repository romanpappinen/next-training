export type User = {
    id: number;
    name: string;
    email: string;
};

export const users: User[] = [
    {
        id: 1,
        name: "Roman",
        email: "roman@example.com",
    },
    {
        id: 2,
        name: "Alex",
        email: "alex@example.com",
    },
];
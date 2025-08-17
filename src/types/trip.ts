export type Trip = {
    id: number;
    title: string;
    date: string;
    price: number;
    style: string;
    rating: number;
};

export type Application = {
    tripId: number;
    motivation: string;
    status: "pending" | "accepted" | "rejected";
};

import { useEffect, useState, type JSX } from "react";
import "../../styles.css";

type Order = {
    id: string;
    customer: string;
    total: string;
};

const fakeOrders: Order[] = [
    { id: "PED-1042", customer: "Ana Torres", total: "34,90 €" },
    { id: "PED-1043", customer: "Luis Martín", total: "12,50 €" },
    { id: "PED-1044", customer: "Marta Gil", total: "89,00 €" },
    { id: "PED-1045", customer: "Diego Ruiz", total: "24,10 €" },
    { id: "PED-1046", customer: "Clara Peña", total: "56,30 €" }
];

function useOrders(delay = 2500): { data: Order[]; isLoading: boolean } {
    const [data, setData] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setData(fakeOrders);
            setIsLoading(false);
        }, delay);

        return () => window.clearTimeout(timer);
    }, [delay]);

    return { data, isLoading };
}

type OrderSkeletonProps = {
    rows?: number;
};

function OrderSkeleton({ rows = 5 }: OrderSkeletonProps): JSX.Element {
    return (
        <ul className="order-list" aria-busy="true" aria-label="Cargando pedidos">
            {Array.from({ length: rows }).map((_, index) => (
                <li key={index} className="order-row skeleton-row">
                    <span className="skeleton-block skeleton-id" />
                    <span className="skeleton-block skeleton-name" />
                    <span className="skeleton-block skeleton-total" />
                </li>
            ))}
        </ul>
    );
}

type OrderListProps = {
    data: Order[];
};

function OrderList({ data }: OrderListProps): JSX.Element {
    return (
        <ul className="order-list">
            {data.map((order) => (
                <li key={order.id} className="order-row">
                    <strong>{order.id}</strong>
                    <span>{order.customer}</span>
                    <span>{order.total}</span>
                </li>
            ))}
        </ul>
    );
}

export default function App(): JSX.Element {
    const { data, isLoading } = useOrders(2500);

    return (
        <main className="page">
            <section className="demo-card">
                <h1>Pedidos</h1>
                {isLoading ? <OrderSkeleton rows={5} /> : <OrderList data={data} />}
            </section>
        </main>
    );
}
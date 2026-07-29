import {Metadata} from "next";
import {PickupColorPage} from "@/pages";

export const metadata: Metadata = {
    title: "Pickup Color — онлайн-палитра цветов и подбор оттенков",
    description:
        "Pickup Color — бесплатный онлайн-инструмент для выбора, сохранения и работы с цветовыми палитрами. Подходит для дизайнеров и frontend-разработчиков.",

    openGraph: {
        title: "Pickup Color — подбор цветов и палитр",
        description:
            "Удобный сервис для работы с цветами: создавайте палитры, подбирайте оттенки и используйте их в своих проектах.",
        url: "https://webcos.ru/projects/pickup-color",
        type: "website",
    },

    alternates: {
        canonical: "https://webcos.ru/projects/pickup-color",
    },
};

export default function PickupColor() {
    return (
        <PickupColorPage/>
    );
}

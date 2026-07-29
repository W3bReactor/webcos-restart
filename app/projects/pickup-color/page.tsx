import {Metadata} from "next";
import {PickupColorPage} from "@/pages";

export const metadata: Metadata = {
    title: "Pickup Color — удобный выбор цвета из изображения | Webcos",
    description:
        "Pickup Color — инструмент для точного выбора цвета из любого изображения. Поддержка HEX и RGBA, зум, лупа, история цветов, Drag & Drop, Ctrl+V и работа на любых устройствах.",

    openGraph: {
        title: "Pickup Color — выбрать цвет из изображения",
        description:
            "Выбирайте любой цвет из изображения с высокой точностью. Зум, лупа, HEX/RGBA, история цветов и удобная работа на ПК и мобильных устройствах.",
        url: "https://webcos.ru/projects/pickup-color",
        type: "website",
    },

    keywords: [
        "выбрать цвет из изображения",
        "пипетка онлайн",
        "color picker",
        "eyedropper",
        "HEX",
        "RGBA",
        "определить цвет",
        "палитра изображения",
        "цвет из картинки",
    ],

    alternates: {
        canonical: "https://webcos.ru/projects/pickup-color",
    },
};
export default function PickupColor() {
    return (
        <PickupColorPage/>
    );
}

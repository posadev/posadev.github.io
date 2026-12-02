import { ISponsor } from "@/types/types.ts";
import zillow from "@/img/sponsors/zillow.png";
import atdac from "@/img/sponsors/atdac.png";
import capitalOne from "@/img/sponsors/capital_one.png";

export const sponsors: Array<ISponsor> = [
    {
        id: "zillow",
        name: "Zillow",
        image: zillow,
        isPaid: true,
        type: "diamond",
    },
    {
        id: "capital_one",
        name: "Capital One",
        image: capitalOne,
        isPaid: true,
        type: "diamond",
    },
    {
        id: "atdac",
        name: "ATDAC",
        image: atdac,
        isPaid: true,
        type: "silver",
    },
];

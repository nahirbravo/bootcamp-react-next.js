import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'pricing page',
 description: 'pricing Descirption',
 keywords: ['page']
};

export default function PricingPage () {
    return(
        <>
        <span className="text-7xl">Pricing page</span>
        </>
    )
}
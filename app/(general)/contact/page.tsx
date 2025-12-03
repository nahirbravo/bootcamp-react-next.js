import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'contact page',
 description: 'contact DEscripton',
 keywords: ['hola']
};

export default function ContactPage () {
    return(
        <>
        <span className="text-7xl">contact page</span>
        </>
    )
}
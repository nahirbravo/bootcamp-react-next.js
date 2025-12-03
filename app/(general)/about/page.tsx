import { Metadata } from "next";

export const metadata: Metadata = {
 title: 'about page',
 description: 'about Description',
 keywords: ['AboutPage', 'Nahir', 'Informacion', '...']
};

export default function AboutPage () {
    return(
      
        <span className="text-7xl"> About Page</span>
      
    )
}
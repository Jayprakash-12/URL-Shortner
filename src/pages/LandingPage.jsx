import React, { useState } from "react";
import {Input} from "../components/ui/input"
import { Button } from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion"
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
    const [longUrl, setLongUrl]  =useState();
    const navigate = useNavigate();
    const handleShorten = (e) => {
        e.preventDefault()
        if(longUrl)navigate(`/auth?createNew=${longUrl}`)
    }

    return(
        <div className="flex flex-col items-center">
            <h2 className="my-10 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-white text-center font-extrabold">
                The only URL Shortner <br/> you&rsquo;ll ever need! 👇 
            </h2>
            <form onSubmit={handleShorten} className="sm:h-14 flex flex-col sm:flex-row w-full md:w-2/4 gap-2">
                <Input type="url" placeholder="Enter your looong URL" value={longUrl} onChange={(e) => setLongUrl(e.target.value)} className="h-full flex-1 py-4 px-4"/>

                <Button className="h-full" type="submit" variant="destructive">Shorten!</Button>
            </form>
            <img src="banner.png" alt="banner" className="w-full my-11 md:px-11" />
            <Accordion type="multiple" collapsible className="w-full md:px-11">
                <AccordionItem value="item-1">
                    <AccordionTrigger>How does the Shorten URL works?</AccordionTrigger>
                    <AccordionContent>
                        When you enter a long URL and click "Shorten!", our service generates a unique, shorter link that redirects to your original URL. This makes sharing links easier and saves space, especially on social media or messaging platforms.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Is the shortened URL permanent?</AccordionTrigger>
                    <AccordionContent>
                        Yes, once created, your shortened URL will continue to redirect to the original link unless it is manually deleted or expires based on service policies.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>Is my data safe when using this service?</AccordionTrigger>
                    <AccordionContent>
                        We prioritize security and privacy. Your original URLs are stored securely, and we do not share your data with third parties without consent.
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}
export default LandingPage
import { useNavigate, useSearchParams } from "react-router-dom";
import { UrlState } from "../context";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog"
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import Error from "./Error";
import { Card } from "./ui/card";
import { useRef, useState, useEffect } from "react";
import * as yup from 'yup'
import QRCode from "react-qr-code";
import useFetch from "../hooks/use-fetch";
import { createUrl } from "../db/apiUrls";
import { BeatLoader } from "react-spinners";

const CreateLink = () => {
    const {user} = UrlState();
    const navigate = useNavigate();

    const ref = useRef()

    let [searchParams, setSearchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");

    const [errors, setErrors] = useState({});
    const [formValues, setFormValues] = useState({
        title: "",
        longUrl: longLink ? longLink : "",
        customUrl: "",
    });

    const schema = yup.object().shape({
        title: yup.string().required("Title is required"),
        longUrl: yup
            .string()
            .url("Must be a valid URL")
            .required("Long URL is required"),
        customUrl: yup.string(),
    });

    const handleChange = (e) => {
        setFormValues({
            ...formValues,
            [e.target.id]: e.target.value,
        });
    };


    const {loading, error, data, fn: fnCreateUrl} = useFetch(createUrl, user ? {...formValues, user_id: user.id} : null);

    useEffect(() => {
        if (error === null && data) {
            navigate(`/link/${data[0].id}`);
        }
    }, [error, data]);

    // const createNewLink = async () => {
    //     setErrors({});
    //     try {
    //         // if(!user?.id) return;
    //         await schema.validate(formValues, {abortEarly: false})
    //         const canvas = ref.current.canvasRef.current;
    //         const blob = await new Promise((resolve) => canvas.toBlob(resolve));

    //         await fnCreateUrl(blob);
    //     } catch (e) {
    //         const newErrors = {};
    //         e?.inner?.forEach((err) => {
    //             newErrors[err.path] = err.message;
    //         });
    //         setErrors(newErrors);
    //     }
    // }

   const createNewLink = async () => {
        setErrors({});

        try {
            if (!user?.id) return;

            await schema.validate(formValues, { abortEarly: false });

            const svg = ref.current.querySelector("svg");
            const serializer = new XMLSerializer();
            const svgStr = serializer.serializeToString(svg);

            const canvas = document.createElement("canvas");
            canvas.width = 250;
            canvas.height = 250;

            const ctx = canvas.getContext("2d");
            const img = new Image();

            img.onload = () => {
                ctx.drawImage(img, 0, 0);
                canvas.toBlob(async (blob) => {
                    await fnCreateUrl(blob);
                });
            };

            img.src =
                "data:image/svg+xml;base64," +
                btoa(unescape(encodeURIComponent(svgStr)));
        } catch (e) {
            const newErrors = {};
            e?.inner?.forEach((err) => {
            newErrors[err.path] = err.message;
            });
            setErrors(newErrors);
        }
    };




    return (
            <Dialog defaultOpen={longLink} onOpenChange={(res) => {if(!res) setSearchParams({})}}>
                <DialogTrigger asChild>
                    <Button variant="destructive">Create New Link</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="font-bold text-2xl">Create New</DialogTitle>
                    </DialogHeader>

                    {/* {formValues?.longUrl && <QRCode value={formValues?.longUrl} size={250} ref={ref}/>} */}
                    {formValues?.longUrl && (
  <div ref={ref}>
    <QRCode value={formValues.longUrl} size={250} />
  </div>
)}


                    <Input id="title" placeholder="Short Link's Title" value={formValues.title} onChange={handleChange}/>
                    {errors.title && <Error message={errors.title} />}

                    <Input id="longUrl" placeholder="Enter your Loong URL" value={formValues.longUrl} onChange={handleChange}/>
                    {errors.longUrl && <Error message={errors.longUrl} />}
                    <div className="flex items-center gap-2">
                        <Card className="p-2">shortn.in</Card> /
                        <Input id="customUrl" placeholder="Custom Link (optional)" value={formValues.customUrl} onChange={handleChange}/>
                    </div>
                    {error && <Error message={error.message} />}
                    <DialogFooter className="sm:justify-start">
                        <Button disabled={loading} onClick={createNewLink} variant="destructive">
                            {loading ? <BeatLoader size={10} color="white" /> : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
    )
}

export default CreateLink
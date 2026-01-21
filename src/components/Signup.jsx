import React, { useEffect, useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card"
import {Input} from "../components/ui/input"
import { Button } from "./ui/button";
import { BeatLoader } from "react-spinners";
import Error from "./Error";
import * as Yup from 'yup'
import useFetch from "../hooks/use-fetch";
import { signup } from "../db/apiAuth";
import { useNavigate, useSearchParams } from "react-router-dom";



const Signup = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        profile_pic: null,
    })

    const [errors, setErrors] = useState({});
    
    const navigate = useNavigate();
    let [searchParams] = useSearchParams();
    const longLink = searchParams.get("createNew");

    // const handleInputChange = (e) => {
    //     const {name, value, files} = e.target
    //     setFormData((prevState) => ({
    //         ...prevState,
    //         [name] : files ? files[0] : value,
    //     }))
    // }

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "email"
                ? value.trim()              
                : files
                ? files[0]
                : value,
        }));
    };

    const {data, loading, error, fn: fnSignup} = useFetch(signup, formData)
    // const {fetchUser} = UrlState();

    useEffect(() => {
        if(error === null && data){
            navigate(`/dashboard?${longLink ? `createNew=${longLink}` : ""}`);
            // fetchUser();
        }
    }, [data, error])

    const handleSignup = async () => {
        setErrors({})
        // setLoading(true)
        try {
            const schema = Yup.object().shape({
                name: Yup.string().required("Name is required"),
                email:Yup.string().email("Invalid Email").required("Email is Required"),
                password:Yup.string().min(6, "Passwrd must be atleast 6 characters").required("Password is Required"),
                profile_pic: Yup.mixed().required("Profile picture is required"),
            })

            await schema.validate(formData, {abortEarly: false})
            // api call
            console.log("EMAIL SENT TO SUPABASE:", JSON.stringify(formData.email));
            await fnSignup()
        } catch (error) {
          const newErrors = {};
          if (error?.inner) {
            error.inner.forEach((err) => {
                newErrors[err.path] = err.message;
            });

            setErrors(newErrors);
          } else {
            setErrors({api: error.message});
          }
        }
    }

    return(
        <Card>
            <CardHeader>
                <CardTitle>Signup</CardTitle>
                <CardDescription>
                    Create a new account if you haven&rsquo;t already
                </CardDescription>
                {error && <Error message={error.message}/>}

            </CardHeader>
            <CardContent className="space-y-2">
                <div className="space-y-1">
                    <Input name="name" type="text" placeholder="Enter Name" onChange={handleInputChange}/>
                    {errors.name && <Error message={errors.name}/>}
                </div>
                <div className="space-y-1">
                    <Input name="email" type="email" placeholder="Enter Email" onChange={handleInputChange}/>
                    {errors.email && <Error message={errors.email}/>}
                </div>
                <div className="space-y-1">
                    <Input name="password" type="password" placeholder="Enter Password" onChange={handleInputChange}/>
                    {errors.password && <Error message={errors.password}/>}
                </div>
                <div className="space-y-1">
                    <input name="profile_pic" type="file" accept="image/*" onChange={handleInputChange}/>
                    {errors.profile_pic && <Error message={errors.profile_pic}/>}
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSignup}>{loading ? <BeatLoader size={10} color="#36d7b7" /> : "Create Account"}</Button>
            </CardFooter>
        </Card>
    )
}
export default Signup
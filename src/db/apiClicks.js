import supabase from "./supabase";
import {UAParser} from "ua-parser-js"


export async function getClicksForUrls(urlIds) {
     if (!urlIds || urlIds.length === 0) return [];
    const {data, error} = await supabase.from("clicks").select("*").in("url_id", urlIds)
    // if(!session.session)return null;
    if(error) {
        console.error(error.message)
        throw new Error("Unable to load Clicks");
    }
    return data;
}

const parser = new UAParser();

export const storeClicks = async ({ id, originalUrl }) => {
  try {
    const res = parser.getResult();

    let device = "desktop";
    if (res.device?.type) {
      device = res.device.type;
    }
    device = device.toLowerCase();

    const response = await fetch("https://ipapi.co/json");
    const { city, country_name: country } = await response.json();

    await supabase.from("clicks").insert({
      url_id: id,
      city,
      country,
      device,
    });

    window.location.href = originalUrl;
  } catch (error) {
    console.error("Error recording click", error);
  }
};


export async function getClicksForUrl(url_id) {
    const {data, error} = await supabase
        .from("clicks")
        .select("*")
        .eq("url_id", url_id);

    if (error) {
        console.error(error);
        throw new Error("Unable to load Stats");
    }

    return data;
}
import { useState, useEffect } from "react";
import { GetPosts } from "../../Config/API/posts";
import { error } from "../Alerts/Message";

export function useFetchEventPosts(role) {
  const [fetchloading, setfetchloading] = useState(false);
  const [POSTS, setPOSTS] = useState([]);

  const GetAllPosts = async (controller) => {
    try {
      setfetchloading(true);
      //role=player , to get events in player home
      const res = await GetPosts(controller, role);
      if (!res.ok) {
        throw new Error(res.statusText + " - " + res.url);
      }
      const data = await res.json();
      if (data.type !== "success") {
        // Swal.fire({
        //     icon: 'error',
        //     title: "An Error Occurred! Check your internet connection"
        // })
        error(data?.result || "An Error Occurred! Check your internet connection");
      } else {
        setPOSTS(data?.result || []);
        console.log("All Posts Fetched");
      }
      setfetchloading(false);
    } catch (e) {
      console.log(e);
      error(e.message);
      setfetchloading(false);
    }
  };
  useEffect(() => {
    const controller = new AbortController();
    GetAllPosts(controller);
    return () => {
      controller.abort();
      setfetchloading(null);
      setPOSTS(null);
    };
  }, []);

  return {
    fetchloading,
    setfetchloading,
    POSTS,
    setPOSTS
  };
}

import Header from "../components/Header"
import { useEffect } from "react";

export default function Dashboard () {
    useEffect(() => {
        document.title = "Dashboard";
    }, []);
    return (
        <Header active={"Dash"} />
    )
}

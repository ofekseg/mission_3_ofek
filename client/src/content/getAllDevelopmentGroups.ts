import axios from "axios";

export default async function getDevelopmentsGroups() {
    const result = await axios.get(`http://localhost:3000/developments`)
    console.log(result)
    return result.data
}
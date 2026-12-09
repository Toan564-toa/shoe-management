import API_URL from "../configs/api"

export const getAllShoes = async () => {
    const response = await fetch(`${API_URL}/shoes`,{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })
    return response.json()
}

export const getShoeById = async (id) => {
    // console.log("id: ", id)
    const response = await fetch(`${API_URL}/shoes/${id}`,{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })
    return response.json()
}

export const createShoe = async (data) => {
    const response = await fetch(`${API_URL}/shoes/`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    return response.json()
}

export const updateShoeById = async (id,data) => {
    const response = await fetch(`${API_URL}/shoes/${id}`,{
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    return response.json()
}

export const deleteShoeById = async (id) => {
    const response = await fetch(`${API_URL}/shoes/${id}`,{
        method: "DELETE",
    })
    return response.json()
}
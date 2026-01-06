import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchtask = async (token) => {
  const response = await axios.get(`${API_URL}/task`, {
    headers: {
      Authorization: `Bearer ${token}`, // ✅ REQUIRED
    },
  });

  return response.data;
};

export const createtask=async(taskname,token)=>{
    const response=await axios.post(`${API_URL}/add-task`,{taskname},{
        headers:{
            Authorization:`Bearer ${token}`
        }
    });
    return response.data;
}

export const deletetask=async(id,token)=>{
    const response=await axios.delete(`${API_URL}/delete-task/${id}`,{
        headers:{
            Authorization:`Bearer ${token}`,
        },
    });
  return response.data;
};

export const edittask=async(id,taskname,token)=>{
    const response=await axios.put(`${API_URL}/edit-task/${id}`,{taskname},{
        headers:{
            Authorization:`Bearer ${token}`,
        },
    });
    return response.data;
};

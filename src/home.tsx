import { useAtom } from "jotai";
import { deleteDataAtom, getLoadebleAtom } from "./store/todo.atom";
import { useState } from "react";
import { useForm } from "react-hook-form"; 

const Home = () => {
  const [, deleteData] = useAtom(deleteDataAtom);
  const [value] = useAtom(getLoadebleAtom);
  const [data, setData] = useState([]);
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (formData) => {
    setData((prev) => [...prev, formData]);
    console.log("Маълумоти нав ба state илова шуд:", formData);
  };

  if (value.state === "loading") {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input defaultValue="test" {...register("example")} />
        <input {...register("exampleRequired", { required: true })} />
        {errors.exampleRequired && <span>This field is required</span>}

        <input type="submit" value="Send" />
      </form>

      <hr />

      <div style={{ marginTop: "20px" }}>
        {value?.data?.map((e) => (
          <div key={e.id || e.name} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <h1>{e.name}</h1>
            <button onClick={() => deleteData(e.id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
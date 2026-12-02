import { useState } from "react";
import Header from "../components/header/Header";
import Board from "../components/Board/Board";
import Actions from "../components/actionButtons/Actions";

function MainPage() {
    const [tasks, setTasks] = useState([]);

    return (
        <div className="">
            <Header />
            <Actions tasks={tasks} setTasks={setTasks}/>
            <Board tasks={tasks} setTasks={setTasks}/>
        </div>
    )
}

export default MainPage;
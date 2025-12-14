import React from "react";
import Header from "../../../shared/component/header/header"
import hederimg from "../../../assets/images/boy.png"


const Userlist=()=>{
    return(
          <>
        <Header title={'User List'} description={'You can now add your items that any user can order it from the Application and you can edit'} imgurl={hederimg} />
        <h2>User list</h2>
        </>

    )
}

export default Userlist;
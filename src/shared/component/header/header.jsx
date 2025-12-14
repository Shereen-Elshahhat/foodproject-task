import React from "react";


const Header=({title,description,imgurl})=>{
    return(
        <>
        
            <header className="header-details ">
            <div className="container-fluid bg-success">
                <div className="row">
                    <div className="col-md-8 ">
                        <div className=" h-100 d-flex flex-column justify-content-center  text-white">
                            <h2>{title}</h2>
                            <p>{description}</p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="h-100 text-end">
                            <img className="w-75" src={imgurl} alt=""/>
                        </div>
                    </div>
                </div>
            </div>
        </header>

        </>

    )
}

export default Header;
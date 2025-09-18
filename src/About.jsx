

function About(){
    return(
        <div className="">
        <div id="about" className="w-full lg:h-[650px] md:h-[650px] sm:h-[650px] h-[750px] flex ">
            <div className="  hidden lg:block w-64"></div>

           <div className="w-[450px] lg:block md:block sm:hidden hidden bg-brand-light">
             <img className="w-[300px] h-[610px] lg:block md:block  hidden ml-20" src="depositphotos_127258690-stock-photo-attractive-young-woman-pointing-finger-removebg-preview.png"/>
           </div>
         <div className="w-72  mt-28 lg:ml-16 md:ml-8 sm:ml-8 ml-6">
          <h1 className="text-green-800 font-bold">MY INTRO</h1>
          <h1 className="text-4xl mt-2 font-bold">About Me</h1>
       <p className="text-[18px] mt-5 lg:w-[550px]  md:w-[500px] sm:w-[500px] w-[300px]">
Here, I focus on a range of items and features that we use in life without giving them a second thought. such as Coca Cola. Dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.

View</p>
      <h1 className="text-[19px] mt-10 font-bold">Name  :<span className="text-green-800">
      Ramal Murtaza</span></h1>
      <h1 className="text-[19px] mt-5 font-bold whitespace-nowrap">
      Date of Birth : 
     <span className="text-green-800"> December 25,2001</span>
      </h1>
      <h1 className="text-[19px] mt-5 font-bold whitespace-nowrap">
      Adress : 
     <span className="text-green-800"> NashtarChowk,SadikAbad</span>
      </h1>
      <h1 className="text-[19px] mt-5 font-bold whitespace-nowrap">
      Email : 
     <span className="text-green-800"> ramalmurtaza@gmail.com</span>
      </h1>
       <h1 className="text-[19px] mt-5 font-bold whitespace-nowrap">
      Phone : 
     <span className="text-green-800"> 0301-3390859</span>
      </h1>


         </div>

        </div>

        </div>
    )
}


export default About;
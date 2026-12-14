// ================= BATAU PROJECT GALLERY =================


const params = new URLSearchParams(window.location.search);


const category = params.get("category");

const subcategory = params.get("subcategory");



const galleryTitle = 
document.getElementById("gallery-title");


const galleryContainer =
document.getElementById("gallery-container");


const subcategoryContainer =
document.getElementById("subcategory-container");




// ================= PROJECT DATABASE =================


const projects = {


electrical: {

title:"Electrical Installations",

images:[

"images/electrical/electric1.png",
"images/electrical/electric2.png",
"images/electrical/electric3.png",
"images/electrical/electric4.png",
"images/electrical/electric5.png",
"images/electrical/project1.jpeg",

]

},




renovations:{


title:"Renovations",


subcategories:{


painting:{

title:"Painting",

images:[

"images/painting/paint1.png",
"images/painting/paint2.png",
"images/painting/paint3.png",
"images/painting/project3.jpeg"

]

},



ceilings:{

title:"Ceilings",

images:[

"images/ceilings/celing21.png",
"images/ceilings/celling1.png",
"images/ceilings/celling2.png",
"images/ceilings/celling3.png",
"images/ceilings/celling4.png",
"images/ceilings/celling23.png",
"images/ceilings/celling24.png",
"images/ceilings/celling25.png",
"images/ceilings/celling26.png",
"images/ceilings/project5.jpeg"

]

},



rhinoCeiling:{

title:"Rhino Ceiling",

images:[

"images/rhinoCeiling/rhino1.png",
"images/rhinoCeiling/rhino2.png",
"images/rhinoCeiling/rhino3.png",
"images/rhinoCeiling/rhino4.png",
"images/rhinoCeiling/rhino5.png"

]

},



tiles:{

title:"Tiling",

images:[

"images/tiles/tiles1.png",
"images/tiles/tiles2.png",
"images/tiles/tiles3.png",
"images/tiles/tiles11.png"

]

},



gamazine:{

title:"Gamazine",

images:[

"images/gamazine/gamazine1.png",
"images/gamazine/gamazin2.png"

]

}



}



},






carpentry:{


title:"Carpentry",


subcategories:{


kitchens:{

title:"Kitchen Units",

images:[

"images/kitchen/kitc1.png",
"images/kitchen/kitc2.png",
"images/kitchen/kitc3.png",
"images/kitchen/kitc4.png",
"images/kitchen/kitc5.png",
"images/kitchen/kitc6.png",
"images/kitchen/kitc7.png",
"images/kitchen/kitc11.png",
"images/kitchen/kitc12.png"

]

},


tvstands:{

title:"TV Stands",

images:[

"images/tvstands/project2.jpeg",
"images/tvstands/tv0.png",
"images/tvstands/tv1.png",
"images/tvstands/tv2.png",
"images/tvstands/tv3.png",
"images/tvstands/tv4.png",
"images/tvstands/tv5.png",
"images/tvstands/tv6.png",
"images/tvstands/tv7.png"

]

},


wardrobes:{

title:"Wardrobes",

images:[

"images/wardrobes/project6.jpeg",
"images/wardrobes/wordrop0.png",
"images/wardrobes/wordrop1.png",
"images/wardrobes/wordrop2.png",
"images/wardrobes/wordrop3.png",
"images/wardrobes/wordrop4.png",
"images/wardrobes/wordrop5.png",
"images/wardrobes/wordrop6.png",
"images/wardrobes/wordrop7.png",
"images/wardrobes/wordrop8.png",
"images/wardrobes/wordrop9.png",
"images/wardrobes/wordrop11.png",
"images/wardrobes/wordrop12.png"

]

},


bars:{

title:"Bars",

images:[

"images/bar/bar1.png",
"images/bar/bar2.png",

]

}



}


},







exterior:{


title:"Exterior & Steel Works",


subcategories:{


welding:{

title:"Welding",

images:[

"images/welding/welding1.png",
"images/welding/welding2.png",
"images/welding/welding3.png",
"images/welding/welding4.png"

]

},



tankstands:{

title:"Tank Stands",

images:[

"images/tankstands/project4.jpeg",
"images/tankstands/tankStand1.png",
"images/tankstands/tankStand2.png",
"images/tankstands/tankStand3.png",
"images/tankstands/tankStand4.png"

]

}



}


},






specialized:{


title:"Specialized Services",


subcategories:{


aircon:{

title:"Air Conditioning",

images:[

"images/aircon/aircon1.png",
"images/aircon/aircon2.png",
"images/aircon/aircon3.png"

]

}


}


}



};





// ================= DISPLAY SUBCATEGORIES =================


function showSubcategories(categoryData){


galleryTitle.innerHTML =
categoryData.title;



Object.keys(categoryData.subcategories)
.forEach(sub=>{


const item =
categoryData.subcategories[sub];



subcategoryContainer.innerHTML += `


<button class="subcategory-btn"
onclick="openSubcategory('${category}','${sub}')">


${item.title}


</button>


`;



});


}







// ================= OPEN SUBCATEGORY =================


function openSubcategory(category, sub){


window.location.href =

`gallery.html?category=${category}&subcategory=${sub}`;


}








// ================= DISPLAY IMAGES =================


function showImages(data){


galleryTitle.innerHTML =
data.title;



data.images.forEach(image=>{


galleryContainer.innerHTML += `


<img src="${image}" 
class="gallery-image">


`;


});


}







// ================= LOAD PAGE =================


if(projects[category]){


const currentCategory =
projects[category];



if(subcategory && currentCategory.subcategories){


showImages(
currentCategory.subcategories[subcategory]
);


// Change the back link to return to the subcategory list
const backLink =
document.getElementById("back-link");


backLink.href =
`gallery.html?category=${category}`;


backLink.innerHTML =
"← Back to Subcategories";


}


else if(currentCategory.subcategories){


showSubcategories(currentCategory);


}


else{


showImages(currentCategory);


}



}

else{


galleryTitle.innerHTML =
"No Projects Found";


}
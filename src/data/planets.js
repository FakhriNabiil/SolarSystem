export const planetsData = [
    { 
        name: "Mercury", 
        radius: 0.3, 
        distance: 4, 
        speed: 0.04, 
        texture: "/textures/mercury.jpg", 
        atmosphere: false,
        info: "Merkurius. Planet terkecil, dan yang paling dekat dengan Matahari. Siang harinya membakar hingga empat ratus tiga puluh derajat Celsius, namun begitu malam tiba, suhunya anjlok drastis ke minus seratus delapan puluh derajat. Dunia dengan kontras paling ekstrem di tata surya kita." 
    },
    { 
        name: "Venus",
        radius: 0.5, 
        distance: 6, 
        speed: 0.015, 
        texture: "/textures/venus.jpg",
        atmosphere: true,
        info: "Venus. Dari kejauhan, ia tampak sebagai bintang kejora yang memesona. Namun di balik awan tebalnya, tersembunyi neraka: suhu permukaan mencapai empat ratus enam puluh derajat Celsius, lebih panas dari Merkurius sekalipun, planet terpanas di seluruh tata surya." 
    },
    { 
        name: "Earth",   
        radius: 0.5, 
        distance: 9, 
        speed: 0.01, 
        texture: "/textures/earth.jpg", 
        atmosphere: true,
        info: "Bumi. Titik biru pucat yang kita sebut rumah. Dari miliaran planet yang mungkin ada di galaksi ini, baru satu-satunya ini yang diketahui menyimpan kehidupan. Lautan, hutan, dan langit biru, sebuah keajaiban kosmik yang jarang." 
    },
    { 
        name: "Mars",    
        radius: 0.4, 
        distance: 12, 
        speed: 0.008, 
        texture: "/textures/mars.jpg", 
        atmosphere: false,
        info: "Mars. Planet Merah. Di permukaannya berdiri Olympus Mons, gunung tertinggi di seluruh tata surya, menjulang tiga kali lebih tinggi dari Gunung Everest. Para ilmuwan meyakini, jutaan tahun lalu, air pernah mengalir di sini." 
    },
    { 
        name: "Jupiter", 
        radius: 1.2, 
        distance: 17, 
        speed: 0.004, 
        texture: "/textures/jupiter.jpg", 
        atmosphere: false,
        info: "Jupiter. Raksasa gas yang begitu masif, hingga seluruh planet lain di tata surya bisa muat di dalamnya. Badai raksasanya, Bintik Merah Besar, telah mengamuk selama lebih dari tiga ratus tahun, lebih luas dari diameter Bumi itu sendiri." 
    },
    { 
        name: "Saturn",  
        radius: 1.0, 
        distance: 23, 
        speed: 0.003, 
        texture: "/textures/saturn.jpg", 
        atmosphere: false,
        info: "Saturnus. Sang permata tata surya. Cincin megahnya tersusun dari miliaran kepingan es dan batu, sebagian sekecil butir pasir, sebagian sebesar gunung. Keindahan yang lahir dari kehancuran purba." 
    },
    { 
        name: "Uranus",  
        radius: 0.7, 
        distance: 29, 
        speed: 0.002, 
        texture: "/textures/uranus.jpg", 
        atmosphere: false,
        info: "Uranus. Planet yang berputar menyamping, dengan kemiringan hampir sembilan puluh delapan derajat, seolah menggelinding, bukan berputar, mengelilingi Matahari. Sebuah anomali yang hingga kini masih menjadi misteri." 
    },
    { 
        name: "Neptune", 
        radius: 0.65, 
        distance: 35, 
        speed: 0.001, 
        texture: "/textures/neptune.jpg", 
        atmosphere: false,
        info: "Neptunus. Penjaga terluar tata surya kita. Di sinilah angin terkencang tercatat berhembus, mencapai dua ribu seratus kilometer per jam, lebih cepat dari kecepatan suara. Dunia biru yang dingin, sunyi, dan jauh."
    }
];

export const atmosphereData = [
    {
        name: "Venus Atmosphere",
        radius: 0.55,
        texture: "/textures/venus_atmosphere.png",
        color: "#FF4500",
        opacity: 0.5
    },
    {
        name: "Earth Atmosphere",
        radius: 0.55,
        texture: "/textures/earth_atmosphere.png",
        color: "#87CEEB",
        opacity: 0.5
    }
];
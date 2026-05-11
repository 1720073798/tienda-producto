
interface Producto {
    id: string;
    nombre: string;
    descripcion: string;
    imagen: string;
}
export const productos: Producto[]=[
    {
        id: '1',
        nombre: 'Smartphone X1',
        descripcion: 'Smartphone moderno con pantalla AMOLED, cámara de alta resolución y batería de larga duración.',
        imagen: 'https://image.made-in-china.com/251f0j00AGEUewjsLaWd/made-in-china.jpg'
    },
        {
        id: '2',
        nombre: 'Tablet Z10',
        descripcion: 'Tablet potente de 10 pulgadas ideal para estudio, entretenimiento y trabajo diario.',
        imagen: 'https://img.global.news.samsung.com/cl/wp-content/uploads/2019/07/Product-Image-Galaxy-Tab-S6-2.jpg'
    },
        {
        id: '3',
        nombre: 'Auriculares BT',
        descripcion: 'Auriculares Bluetooth con sonido envolvente y cancelación de ruido para mayor comodidad.',
        imagen: 'https://www.laeditorial.com.ar/31248-large_default/auricular-noganet-bt-vincha-a100bt.jpg'
    },
        {
        id: '4',
        nombre: 'Camara Pro 24MP',
        descripcion: 'Cámara digital profesional de 24MP con excelente calidad de imagen y enfoque rápido.',
        imagen: 'https://imgproxy.domestika.org/unsafe/w:1200/rs:fill/plain/src://blog-post-open-graph-covers/000/002/093/2093-original.png?1561557395'
    },
        {
        id: '5',
        nombre: 'Mouse Gamer RGB',
        descripcion: 'Mouse gaming con iluminación RGB y sensor de alta precisión para una experiencia de juego óptima.',
        imagen: 'https://images.unsplash.com/flagged/photo-1561023367-4431103a484f?q=80&w=873&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
]
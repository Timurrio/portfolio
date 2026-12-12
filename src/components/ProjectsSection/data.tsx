import React from "react";
import { projectData } from "../../types/projectData";

import ycdirectoryPreview from "../../assets/ycdirectory/ycDirectoryPreview.webp"
import ycdirectory1 from "../../assets/ycdirectory/ycDirectory1.webp"
import ycdirectory2 from "../../assets/ycdirectory/ycDirectory2.webp"
import ycdirectory3 from "../../assets/ycdirectory/ycDirectory3.webp"
import ycdirectory4 from "../../assets/ycdirectory/ycDirectory4.webp"
import ycdirectory5 from "../../assets/ycdirectory/ycDirectory5.webp"

import ecommercePreview from "../../assets/ecommerce/ecommercePreview.webp"
import ecommerce1 from "../../assets/ecommerce/ecommerce1.webp"
import ecommerce2 from "../../assets/ecommerce/ecommerce2.webp"
import ecommerce3 from "../../assets/ecommerce/ecommerce3.webp"
import ecommerce4 from "../../assets/ecommerce/ecommerce4.webp"

import pokedexPreview from "../../assets/pokedex/pokedexPreview.webp"
import pokedex1 from "../../assets/pokedex/pokedex1.webp"
import pokedex2 from "../../assets/pokedex/pokedex2.webp"
import pokedex3 from "../../assets/pokedex/pokedex3.webp"
import pokedex4 from "../../assets/pokedex/pokedex4.webp"


import easybankPreview from "../../assets/easybank/easybankPreview.webp"
import easybank2 from "../../assets/easybank/easybank2.webp"
import easybank3 from "../../assets/easybank/easybank3.webp"
import easybank5 from "../../assets/easybank/easybank5.webp"
import easybank6 from "../../assets/easybank/easybank6.webp"



import todoPreview from "../../assets/todo/todoPreview.webp"
import todo1 from "../../assets/todo/todo1.webp"
import todo2 from "../../assets/todo/todo2.webp"
import todo3 from "../../assets/todo/todo3.webp"

import moviePreview from "../../assets/movieapp/movieappPreview.webp"
import movie1 from "../../assets/movieapp/movieapp1.webp"
import movie2 from "../../assets/movieapp/movieapp2.webp"
import movie3 from "../../assets/movieapp/movieapp3.webp"
import movie4 from "../../assets/movieapp/movieapp4.webp"
import movie5 from "../../assets/movieapp/movieapp5.webp"



// const DescriptionPlaceholder: React.FC = () => {
//     return (
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur atque ipsam, ipsum vitae facilis esse quis laboriosam numquam sed nulla quibusdam quod nostrum laudantium recusandae temporibus quia ex modi saepe.</p>
//     )
// }

const EcommerceDescription: React.FC = () => {
    return (
        <div>
            <p>
                This is a simple, minimalistic ecommerce website that has product pages, a shopping cart, and a category page.                
            </p>
            <br/>
            <p>
                The design was taken from <a target="_blank" href="https://github.com/Abderraouf-Rahmani">AUTHOR</a>
            </p>
            <p>
                DEMO WEBSITE: <a target="_blank" href="https://timurrio.github.io/raouf-commerce/#/">E-COMMERCE</a>
            </p>
            <p>
                GITHUB REPOSITORY: <a href="https://github.com/Timurrio/raouf-commerce" target="_blank">GITHUB</a>
            </p>
        </div>
    )
}

const PokedexDescription: React.FC = () => {
    return (
        <div>
            <p>
                The Pokedex is a website that allows you to search for information about any Pokemon using filters by type and search by name. There is also a quiz game in which the player needs to guess the name of a Pokemon based on its picture.
            </p>
            <br/>
            <p>
                Data is taken from <a href="https://pokeapi.co/" target="_blank">PokeAPI</a>
            </p>
            <p>
                DEMO WEBSITE: <a href="https://timurrio.github.io/pokemon-api/" target="_blank">POKEDEX</a>
            </p>
            <p>
                GITHUB REPOSITORY: <a href="https://github.com/Timurrio/pokemon-api" target="_blank">GITHUB</a>
            </p>
        </div>
    )
}

const EasybankDescription: React.FC = () => {
    return (
        <div>
            
            <p>
                The Easybank Landing Page is a user-friendly website designed to provide easy access to information.
            </p>
            <br/>
            <p>
                The project was created according to the design and idea from frontendmentor.io challenge: <a href="https://www.frontendmentor.io/challenges/easybank-landing-page-WaUhkoDN" target="_blank">FRONTENDMENTOR</a>
            </p>
             <p>
                DEMO WEBSITE: <a href="https://timurrio.github.io/easybank-landing/" target="_blank">EASYBANK</a>
            </p>
            <p>
                GITHUB REPOSITORY: <a href="https://github.com/Timurrio/easybank-landing" target="_blank">GITHUB</a>
            </p>
        </div>
    )
}

const TodoDescription: React.FC = () => {
    return (
        <div>
            <p>
                A simple todo app with the ability to change color themes, add new tasks and remove old ones.
            </p>
            <br/>
            <p>
                The project was created according to the design and idea from frontendmentor.io challenge: <a href="https://www.frontendmentor.io/challenges/todo-app-Su1_KokOW" target="_blank">FRONTENDMENTOR</a>
            </p>
            <p>
                DEMO WEBSITE: <a href="https://timurrio.github.io/todo-app/" target="_blank">TODO</a>
            </p>
            <p>
                GITHUB REPOSITORY: <a href="https://github.com/Timurrio/todo-app" target="_blank">GITHUB</a>
            </p>
        </div>
    )
}

const YcDirectoryDescription: React.FC = () => {
    return (
        <div>
            <p>
                A web platform for discovering, sharing, and exploring startup ideas. Users can log in using GitHub OAuth, create their own startup posts using Markdown, and browse submissions from others.
            </p>
            <p>
                DEMO WEBSITE: <a href="https://yc-directory-two-sigma.vercel.app/" target="_blank ">Yc-Directory</a>
            </p>
            <p>
                 GITHUB REPOSITORY: <a href="https://github.com/Timurrio/yc-directory" target="_blank">GITHUB</a>
            </p>
        </div>
    )
}

const MovieAppDescription: React.FC = () => {
    return (
        <div>
            <p>
                A mobile application for browsing and exploring movies with detailed information and personalized features. Users can search for movies, view detailed pages with full metadata, and save their favorite films. Popular search trends are tracked and displayed. Authentication and database functionality are implemented via <a href="https://appwrite.io/">Appwrite</a>, while movie data is sourced from the <a href="https://www.themoviedb.org/documentation/api">TMDB API</a>.
            </p>
            <p>
                GITHUB REPOSITORY: <a href="https://github.com/Timurrio/movies_mobile_app" target="_blank">GITHUB</a>                
            </p>
        </div>
    )
}

export const data: projectData[] = [
    {
        previewImage: ycdirectoryPreview,
        header: "Startup platform",
        images: [ycdirectory1, ycdirectory2, ycdirectory4, ycdirectory5],
        link: "https://yc-directory-two-sigma.vercel.app/",
        description: <YcDirectoryDescription/>
    },
    {
        previewImage: moviePreview,
        header: "Movie App",
        images: [movie1, movie2, movie3, movie4, movie5],
        link: "https://github.com/Timurrio/movies_mobile_app",
        description: <MovieAppDescription/>
    },
    {
        previewImage: ecommercePreview,
        header: "E-commerce",
        images: [ecommerce1, ecommerce2, ecommerce3, ecommerce4],
        link: "https://timurrio.github.io/raouf-commerce/#/",
        description: <EcommerceDescription />
    },
    {
        previewImage: pokedexPreview,
        header: "Pokedex",
        images: [pokedex1, pokedex2, pokedex3, pokedex4],
        link: "https://timurrio.github.io/pokemon-api/",
        description: <PokedexDescription />
    },
    {
        previewImage: easybankPreview,
        header: "Bank Landing",
        images: [easybank5, easybank6, easybank2, easybank3, ],
        link: "https://timurrio.github.io/easybank-landing/",
        description: <EasybankDescription />
    },
    {
        previewImage: todoPreview ,
        header: "Todo App",
        images: [todo1, todo2, todo3],
        link: "https://timurrio.github.io/todo-app/",
        description: <TodoDescription />
    }
]

// export const data: projectData[] = [
//     {
//         previewImage: imagePlaceholder,
//         header: "PROJECT",
//         images: [gifPlaceholder, imagePlaceholder, imagePlaceholder, gifPlaceholder],
//         link: "https://react.dev/",
//         description: <DescriptionPlaceholder />
//     },
//     {
//         previewImage: imagePlaceholder,
//         header: "PROJECT",
//         images: [gifPlaceholder, imagePlaceholder, imagePlaceholder, gifPlaceholder],
//         link: "https://react.dev/",
//         description: <DescriptionPlaceholder />
//     },
//     {
//         previewImage: imagePlaceholder,
//         header: "PROJECT",
//         images: [gifPlaceholder, imagePlaceholder, imagePlaceholder, gifPlaceholder],
//         link: "https://react.dev/",
//         description: <DescriptionPlaceholder />
//     },
//     {
//         previewImage: imagePlaceholder,
//         header: "PROJECT",
//         images: [gifPlaceholder, imagePlaceholder, imagePlaceholder, gifPlaceholder],
//         link: "https://react.dev/",
//         description: <DescriptionPlaceholder />
//     },
//     {
//         previewImage: imagePlaceholder,
//         header: "PROJECT",
//         images: [gifPlaceholder, imagePlaceholder, imagePlaceholder, gifPlaceholder],
//         link: "https://react.dev/",
//         description: <DescriptionPlaceholder />
//     }
// ]
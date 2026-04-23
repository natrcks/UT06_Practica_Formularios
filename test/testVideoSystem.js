import { videoSystem } from "../manager/videoSystem.js";
import { Category } from "../entities/category.js";
import { Person } from "../entities/person.js";
import { Resource } from "../entities/resource.js";
import { Coordinate } from "../entities/coordinate.js";
import { User } from "../entities/user.js";
import { Production } from "../entities/production.js";
import { Movie } from "../entities/movie.js";
import { Serie } from "../entities/serie.js";

export function testVideoSystem() {
    console.log("=== VIDEO SYSTEM TEST ===");
    // ENTIDADES
    {
        console.log("=== TEST CATEGORY ===");
        const drama = new Category("Drama", "Películas dramáticas");
        const comedy = new Category("Comedia");
        console.log(drama.toString());
        console.log(comedy.toString());
        try {
            new Category("");
        } catch (e) {
            console.log("Error esperado:", e.message);
        }
    }
    {
        console.log("=== TEST PERSON ===");
        const actor = new Person(
            "Tom",
            "Hanks",
            new Date(1956, 6, 9)
        );
        console.log(actor.toString());
        try {
            new Person("", "Apellido", new Date());
        } catch (e) {
            console.log("Error esperado:", e.message);
        }
    }
    {
        console.log("=== TEST RESOURCE & COORDINATE ===");
        const video = new Resource(120, "https://video.com/movie.mp4");
        console.log(video.toString());
        const location = new Coordinate(40.4168, -3.7038);
        console.log(location.toString());
        try {
            new Resource(-10, "");
        } catch (e) {
            console.log("Error esperado:", e.message);
        }
    }
    {
        console.log("=== TEST USER ===");
        const user = new User("john_doe", "john@email.com", "1234");
        console.log(user.toString());
        try {
            new User("", "", "");
        } catch (e) {
            console.log("Error esperado:", e.message);
        } 
    }

    //HERENCIA
    {
        console.log("=== TEST PRODUCTION (ABSTRACT) ===");
        try {
            new Production("Test", new Date());
        } catch (e) {
            console.log("Error esperado:", e.message);
        }
    }
    {
        console.log("=== TEST MOVIE & SERIE ===");
        const res = new Resource(140, "movie.mp4");
        const movie = new Movie("Inception", new Date(2010, 6, 16), res);
        console.log(movie.toString());
        const serie = new Serie("Breaking Bad", new Date(2008, 0, 20), 5);
        console.log(serie.toString());
    }
    
    //VIDEOSYSTEM
    {
        console.log("=== TEST VIDEOSYSTEM SINGLETON ===");
            console.log(videoSystem.name);

            console.log("=== RESET SYSTEM ===");
            videoSystem.clear();
            {
                console.log("=== TEST ADD METHODS ===");
                const drama = new Category("Drama");
                videoSystem.addCategory(drama);
                const user = new User("ana", "ana@mail.com", "1234");
                videoSystem.addUser(user);
                const movie = new Movie("Matrix", new Date(1999, 2, 31));
                videoSystem.addProduction(movie);
                console.log("Categories:", [...videoSystem.categories]);
                console.log("Users:", [...videoSystem.users]);
                console.log("Productions:", [...videoSystem.productions]);
        }
    }

    //CATEGORIAS
    {
        console.log("=== TEST REMOVE CATEGORY ===");
        videoSystem.clear();
        const drama = new Category("Drama");
        const movie = new Movie("Matrix", new Date(1999, 2, 31));
        videoSystem.addCategory(drama);
        videoSystem.addProduction(movie);
        videoSystem.assignCategory(drama, movie);
        videoSystem.removeCategory(drama);
        console.log("Producciones en Default:",
            [...videoSystem.getProductionsCategory({ name: "Default" })]
        );
    }
    {
        console.log("=== TEST ASSIGN CATEGORY ===");
        videoSystem.clear();
        const drama = new Category("Drama");
        const movie = new Movie("Inception", new Date(2010, 6, 16));
        videoSystem.assignCategory(drama, movie);
        console.log([...videoSystem.getProductionsCategory(drama)]);
    }

    //DIRECTORES
    {
        console.log("=== TEST ADD DIRECTOR ===");
        videoSystem.clear();
        const director = new Person(
            "Christopher",
            "Nolan",
            new Date(1970, 6, 30)
        );
        videoSystem.addDirector(director);
        console.log([...videoSystem.directors]);
    }
    {
        console.log("=== TEST ASSIGN DIRECTOR ===");
        videoSystem.clear();
        const director = new Person(
            "Christopher",
            "Nolan",
            new Date(1970, 6, 30)
        );
        const movie = new Movie("Inception", new Date(2010, 6, 16));
        videoSystem.assignDirector(director, movie);
        console.log(
            "Producciones del director:",
            [...videoSystem.getProductionsDirector(director)]
        );
    }

    //ACTORES
    {
        console.log("=== TEST ADD ACTOR ===");
        videoSystem.clear();
        const actor = new Person(
            "Leonardo",
            "DiCaprio",
            new Date(1974, 10, 11)
        );
        videoSystem.addActor(actor);
        console.log([...videoSystem.actors]);
    }
    {
        console.log("=== TEST ASSIGN ACTOR ===");
        videoSystem.clear();
        const actor = new Person(
            "Leonardo",
            "DiCaprio",
            new Date(1974, 10, 11)
        );
        const movie = new Movie("Inception", new Date(2010, 6, 16));
        videoSystem.assignActor(actor, movie, "Cobb");
        console.log(
            "Producciones del actor:",
            [...videoSystem.getProductionsActor(actor)]
        );
    }

    //CAST
    {
        console.log("=== TEST GET CAST ===");
        videoSystem.clear()
        const actor1 = new Person(
            "Leonardo",
            "DiCaprio",
            new Date(1974, 10, 11)
        );
        const actor2 = new Person(
            "Joseph",
            "Gordon-Levitt",
            new Date(1981, 1, 17)
        );
        const movie = new Movie("Inception", new Date(2010, 6, 16));
        videoSystem.assignActor(actor1, movie, "Cobb");
        videoSystem.assignActor(actor2, movie, "Arthur");
        const cast = videoSystem.getCast(movie);
        for (const member of cast) {
            console.log(member.actor.toString(), "→", member.role);
        }
    }

    //BUSQUEDAS
    {
        console.log("=== TEST FIND PRODUCTIONS ===");
        videoSystem.clear();
        const movie1 = new Movie("Inception", new Date(2010, 6, 16));
        const movie2 = new Movie("Memento", new Date(2000, 9, 11));
        const movie3 = new Movie("Dunkirk", new Date(2017, 6, 21));
        videoSystem.addProduction(movie1, movie2, movie3);
        // Buscar películas posteriores a 2005
        const recent = videoSystem.findProductions(
            p => p.publication.getFullYear() > 2005
        );
        console.log("Producciones después de 2005:");
        for (const p of recent) {
            console.log(p.toString());
        }
        // Buscar y ordenar por año
        const ordered = videoSystem.findProductions(
            () => true,
            (a, b) => a.publication - b.publication
        );
        console.log("Producciones ordenadas por fecha:");
        for (const p of ordered) {
            console.log(p.toString());
        }
    }
    {
        console.log("=== TEST FILTER PRODUCTIONS IN CATEGORY ===");
        videoSystem.clear();
        const drama = new Category("Drama");
        const movie1 = new Movie("Inception", new Date(2010, 6, 16));
        const movie2 = new Movie("Memento", new Date(2000, 9, 11));
        const movie3 = new Movie("Dunkirk", new Date(2017, 6, 21));
        videoSystem.assignCategory(drama, movie1, movie2, movie3);
        // Filtrar películas posteriores a 2005
        const filtered = videoSystem.filterProductionsInCategory(
            drama,
            p => p.publication.getFullYear() > 2005
        );
        console.log("Drama después de 2005:");
        for (const p of filtered) {
            console.log(p.toString());
        }
        // Filtrar y ordenar por fecha
        const ordered = videoSystem.filterProductionsInCategory(
            drama,
            () => true,
            (a, b) => a.publication - b.publication
        );
        console.log("Drama ordenado por fecha:");
        for (const p of ordered) {
            console.log(p.toString());
        }
    }
    console.log("=== END TEST ===");
}
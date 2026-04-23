import { Category } from "../entities/Category.js";
import { User } from "../entities/user.js";
import { Production } from "../entities/production.js";
import { Person } from "../entities/person.js";

class VideoSystem {
    //CONSTRUCTOR QUE IMPLEMENTA EL SINGLETON PARA GARANTIZAR UNA SOLA INSTANCIA
    constructor(name) {
        if (VideoSystem.instance) {
            return VideoSystem.instance;
        }
        if (!name) {
            throw new Error("System name is mandatory.");
        }
        this._name = name || "Default Video System";
        //COLECCIONES PRINCIPALES - FLYWEIGHT
        this._categories = new Map();
        this._users = new Map();
        this._productions = new Map();
        this._actors = new Map();
        this._directors = new Map();
        //RELACIONES ENTRE ENTIDADES
        this._categoryProductions = new Map();
        this._directorProductions = new Map();
        this._actorProductions = new Map();

        VideoSystem.instance = this;
    }
    get name() {
        return this._name;
    }
    get categories() {
        return this._categories.values();
    }
    get users() {
        return this._users.values();
    }
    get productions() {
        return this._productions.values();
    }
    get actors() {
        return this._actors.values();
    }
    get directors() {
        return this._directors.values();
    }
    //AÑADE CATEGORIAS AL SISTEMA 
    addCategory(...categories) {
        for (const category of categories) {
            if (!category || !category.name) {
                throw new Error("Invalid Category");
            }
            if (this._categories.has(category.name)) {
                throw new Error("Category already exists");
            }
            this._categories.set(category.name, category);
            this._categoryProductions.set(category.name, new Set());
        }
        return this._categories.size;
    }
    //AÑADE USUARIOS AL SISTEMA
    addUser(...users) {
        for (const user of users) {
                if (!user || !user.username || !user.email) {
                throw new Error("Invalid User");
            }
            if (this._users.has(user.username)) {
                throw new Error("Username already exists");
            }
            this._users.set(user.username, user);
        }
        return this._users.size;
    }
    //AÑADE PRODUCCIONES AL SISTEMA
    addProduction(...productions) {
        for (const production of productions) {
            if (!production || !production.title) {
                throw new Error("Invalid Production");
            }
            if (this._productions.has(production.title)) {
                throw new Error("Production already exists");
            }
            this._productions.set(production.title, production);
        }
        return this._productions.size;
    }
    //ELIMINA CATEGORIAS DEL SISTEMA
    removeCategory(category) {
        if (!category || !category.name) {
            throw new Error("Invalid Category");
        }
        if (!this._categories.has(category.name)) {
            throw new Error("Category not registered");
        }
        // Crear categoría por defecto si no existe
        if (!this._categories.has("Default")) {
            this._categories.set("Default", { name: "Default" });
            this._categoryProductions.set("Default", new Set());
        }
        // Mover producciones a Default
        const productions = this._categoryProductions.get(category.name);
        const defaultSet = this._categoryProductions.get("Default");
        for (const prod of productions) {
            defaultSet.add(prod);
        }
        this._categoryProductions.delete(category.name);
        this._categories.delete(category.name);
        return this._categories.size;
    }
    //ASIGNA PRODUCCIONES A CATEGORIAS
    assignCategory(category, ...productions) {
        if (!category || !category.name) {
            throw new Error("Invalid Category");
        }
        if (!this._categories.has(category.name)) {
            this.addCategory(category);
        }
        const set = this._categoryProductions.get(category.name);
        for (const production of productions) {
            if (!production || !production.title) {
                throw new Error("Invalid Production");
            }
            if (!this._productions.has(production.title)) {
                this.addProduction(production);
            }
            set.add(production);
        }
        return set.size;
    }
    //OBTIENE PRODUCCIONES DE UNA CATEGORIA
    getProductionsCategory(category) {
        if (!category || !category.name) {
            throw new Error("Invalid Category");
        }
        if (!this._categoryProductions.has(category.name)) {
            throw new Error("Category not registered");
        }
        return this._categoryProductions.get(category.name).values();
    }
    //AÑADE DIRECTORES AL SISTEMA
    addDirector(...directors) {
        for (const director of directors) {
            if (!director || !director.name) {
                throw new Error("Invalid Director");
            }
            if (this._directors.has(director.name)) {
                throw new Error("Director already exists");
            }
            this._directors.set(director.name, director);
            this._directorProductions.set(director.name, new Set());
        }
        return this._directors.size;
    }
    //ASIGNA PRODUCCIONES A DIRECTORES
    assignDirector(director, ...productions) {
        if (!director || !director.name) {
            throw new Error("Invalid Director");
        }
        if (!this._directors.has(director.name)) {
            this.addDirector(director);
        }
        const set = this._directorProductions.get(director.name);
        for (const production of productions) {
            if (!production || !production.title) {
                throw new Error("Invalid Production");
            }
            if (!this._productions.has(production.title)) {
                this.addProduction(production);
            }
            set.add(production);
        }
        return set.size;
    }
    //OBTIENE PRODUCCIONES DE UN DIRECTOR
    getProductionsDirector(director) {
        if (!director || !director.name) {
            throw new Error("Invalid Director");
        }
        if (!this._directorProductions.has(director.name)) {
            throw new Error("Director not registered");
        }
        return this._directorProductions.get(director.name).values();
    }
    //AÑADE ACTORES AL SISTEMA
    addActor(...actors) {
        for (const actor of actors) {
            if (!actor || !actor.name) {
                throw new Error("Invalid Actor");
            }
            if (this._actors.has(actor.name)) {
                throw new Error("Actor already exists");
            }
            this._actors.set(actor.name, actor);
            this._actorProductions.set(actor.name, new Map());
        }
        return this._actors.size;
    }
    //ASIGNA PRODUCCIONES A ACTORES
    assignActor(actor, production, role = "") {
        if (!actor || !actor.name) {
            throw new Error("Invalid Actor");
        }
        if (!production || !production.title) {
            throw new Error("Invalid Production");
        }
        if (!this._actors.has(actor.name)) {
            this.addActor(actor);
        }
        if (!this._productions.has(production.title)) {
            this.addProduction(production);
        }
        const map = this._actorProductions.get(actor.name);
        map.set(production, role);
        return map.size;
    }
    //OBTIENE PRODUCCIONES DE UN ACTOR
    getProductionsActor(actor) {
        if (!actor || !actor.name) {
            throw new Error("Invalid Actor");
        }
        if (!this._actorProductions.has(actor.name)) {
            throw new Error("Actor not registered");
        }
        return this._actorProductions.get(actor.name).entries();
    }
    //OBTIENE EL EL CAST DE UNA PRODUCCION
    getCast(production) {
        if (!production || !production.title) {
            throw new Error("Invalid Production");
        }
        const cast = [];
        for (const [actorName, productionsMap] of this._actorProductions.entries()) {
            if (productionsMap.has(production)) {
                const role = productionsMap.get(production);
                const actor = this._actors.get(actorName);
                cast.push({
                    actor: actor,
                    role: role
                });
            }
        }
        return cast.values();
    }
    //BUSCA PRODUCCIONES SEGUN FILTRO Y ORDEN
    findProductions(filterFn, sortFn = null) {
        if (typeof filterFn !== "function") {
            throw new Error("Filter must be a function");
        }
        let result = [...this._productions.values()].filter(filterFn);
        if (sortFn) {
            if (typeof sortFn !== "function") {
                throw new Error("Sort must be a function");
            }
            result.sort(sortFn);
        }
        return result.values();
    }
    //BUSCA PRODUCCIONES EN UNA CATEGORIA SEGUN FILTRO Y ORDEN
    filterProductionsInCategory(category, filterFn, sortFn = null) {
        if (!category || !category.name) {
            throw new Error("Invalid Category");
        }
        if (!this._categoryProductions.has(category.name)) {
            throw new Error("Category not registered");
        }
        if (typeof filterFn !== "function") {
            throw new Error("Filter must be a function");
        }
        let result = [...this._categoryProductions.get(category.name)]
            .filter(filterFn);
        if (sortFn) {
            if (typeof sortFn !== "function") {
                throw new Error("Sort must be a function");
            }
            result.sort(sortFn);
        }
        return result.values();
    }
    //LIMPIA LAS COLECCIONES DEL SISTEMA PARA EL TESTING
    clear() {
        this._categories.clear();
        this._users.clear();
        this._productions.clear();
        this._actors.clear();
        this._directors.clear();
        this._categoryProductions.clear();
        this._directorProductions.clear();
        this._actorProductions.clear();
    }
}
//EXPORTA LA INSTANCIA DEL SISTEMA DE VIDEO
export const videoSystem = new VideoSystem("My Video System");
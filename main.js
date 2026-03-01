var Person = /** @class */ (function () {
    function Person(name) {
        this.parent = null;
        this.children = [];
        this.name = name;
    }
    return Person;
}());
var FamilyTree = /** @class */ (function () {
    function FamilyTree() {
        this.people = new Map();
    }
    FamilyTree.prototype.getOrCreate = function (name) {
        if (!this.people.has(name)) {
            this.people.set(name, new Person(name));
        }
        return this.people.get(name);
    };
    FamilyTree.prototype.addRelation = function (parentName, childName) {
        var parent = this.getOrCreate(parentName);
        var child = this.getOrCreate(childName);
        child.parent = parent;
        parent.children.push(child);
    };
    FamilyTree.prototype.getAllRelations = function () {
        var list = [];
        this.people.forEach(function (parent) {
            parent.children.forEach(function (child) {
                list.push("".concat(parent.name, " \u2192 ").concat(child.name));
            });
        });
        return list;
    };
    FamilyTree.prototype.getRelation = function (aName, bName) {
        var _a, _b, _c, _d, _e, _f;
        var a = this.people.get(aName);
        var b = this.people.get(bName);
        if (!a || !b)
            return "Не родственники";
        if (b.parent === a)
            return "Родитель";
        if (a.parent === b)
            return "Ребёнок";
        if (((_a = b.parent) === null || _a === void 0 ? void 0 : _a.parent) === a)
            return "Бабушка/Дедушка";
        if (((_b = a.parent) === null || _b === void 0 ? void 0 : _b.parent) === b)
            return "Внук/Внучка";
        if (((_d = (_c = b.parent) === null || _c === void 0 ? void 0 : _c.parent) === null || _d === void 0 ? void 0 : _d.parent) === a)
            return "Прабабушка/Прадедушка";
        if (((_f = (_e = a.parent) === null || _e === void 0 ? void 0 : _e.parent) === null || _f === void 0 ? void 0 : _f.parent) === b)
            return "Правнук/Правнучка";
        if (a.parent && a.parent === b.parent && a !== b) {
            return "Брат/Сестра";
        }
        return "Не родственники";
    };
    return FamilyTree;
}());
// ===== UI =====
var tree = new FamilyTree();
var parentInput = document.getElementById("parentInput");
var childInput = document.getElementById("childInput");
var personA = document.getElementById("personA");
var personB = document.getElementById("personB");
var result = document.getElementById("result");
var relationsList = document.getElementById("relationsList");
function renderRelations() {
    relationsList.innerHTML = "";
    tree.getAllRelations().forEach(function (rel) {
        var li = document.createElement("li");
        li.textContent = rel;
        relationsList.appendChild(li);
    });
}
document.getElementById("addBtn").addEventListener("click", function () {
    var parent = parentInput.value.trim();
    var child = childInput.value.trim();
    if (!parent || !child) {
        result.textContent = "Введите имена";
        return;
    }
    tree.addRelation(parent, child);
    renderRelations();
    result.textContent = "Связь добавлена";
});
document.getElementById("checkBtn").addEventListener("click", function () {
    var a = personA.value.trim();
    var b = personB.value.trim();
    result.textContent = tree.getRelation(a, b);
});

interface IFamilyTree {
  addRelation(parent: string, child: string): void;
  getRelation(a: string, b: string): string;
  getAllRelations(): string[];
}

class Person {
  name: string;
  parent: Person | null = null;
  children: Person[] = [];

  constructor(name: string) {
    this.name = name;
  }
}

class FamilyTree implements IFamilyTree {
  private people = new Map<string, Person>();

  private getOrCreate(name: string): Person {
    if (!this.people.has(name)) {
      this.people.set(name, new Person(name));
    }
    return this.people.get(name)!;
  }

  addRelation(parentName: string, childName: string): void {
    const parent = this.getOrCreate(parentName);
    const child = this.getOrCreate(childName);

    child.parent = parent;
    parent.children.push(child);
  }

  getAllRelations(): string[] {
    const list: string[] = [];

    this.people.forEach(parent => {
      parent.children.forEach(child => {
        list.push(`${parent.name} → ${child.name}`);
      });
    });

    return list;
  }

  getRelation(aName: string, bName: string): string {
    const a = this.people.get(aName);
    const b = this.people.get(bName);
    if (!a || !b) return "Не родственники";

    if (b.parent === a) return "Родитель";
    if (a.parent === b) return "Ребёнок";

    if (b.parent?.parent === a) return "Бабушка/Дедушка";
    if (a.parent?.parent === b) return "Внук/Внучка";

    if (b.parent?.parent?.parent === a) return "Прабабушка/Прадедушка";
    if (a.parent?.parent?.parent === b) return "Правнук/Правнучка";

    if (a.parent && a.parent === b.parent && a !== b) {
      return "Брат/Сестра";
    }

    return "Не родственники";
  }
}

// ===== UI =====

const tree: IFamilyTree = new FamilyTree();

const parentInput = document.getElementById("parentInput") as HTMLInputElement;
const childInput = document.getElementById("childInput") as HTMLInputElement;
const personA = document.getElementById("personA") as HTMLInputElement;
const personB = document.getElementById("personB") as HTMLInputElement;
const result = document.getElementById("result") as HTMLDivElement;
const relationsList = document.getElementById("relationsList") as HTMLUListElement;

function renderRelations() {
  relationsList.innerHTML = "";

  tree.getAllRelations().forEach(rel => {
    const li = document.createElement("li");
    li.textContent = rel;
    relationsList.appendChild(li);
  });
}

document.getElementById("addBtn")!.addEventListener("click", () => {
  const parent = parentInput.value.trim();
  const child = childInput.value.trim();

  if (!parent || !child) {
    result.textContent = "Введите имена";
    return;
  }

  tree.addRelation(parent, child);
  renderRelations();
  result.textContent = "Связь добавлена";
});

document.getElementById("checkBtn")!.addEventListener("click", () => {
  const a = personA.value.trim();
  const b = personB.value.trim();

  result.textContent = tree.getRelation(a, b);
});
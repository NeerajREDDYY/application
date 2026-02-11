export type Person = {
  id: string;
  main?: boolean;
  data: {
    fn: string;
    ln: string;
    gender: "M" | "F";
    age?: string;
    image?: string;
    relationshipCategory?: string;
  };
  rels: {
    father?: string;
    mother?: string;
    spouses: string[];
    children: string[];
  };
};

export const initialTree: Person[] = [
  {
    id: "1",
    main: true,
    data: { fn: "You", ln: "User", gender: "M", age: "30" },
    rels: { spouses: [], children: [] }
  }
];

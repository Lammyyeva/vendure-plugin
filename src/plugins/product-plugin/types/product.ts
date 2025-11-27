export interface CreateProductInput{
    readonly name: string;
    readonly description: string;
}

export interface IPaginationOption{
    readonly skip: number;
    readonly take: number;
}

export interface ISearchOption extends IPaginationOption{
    readonly pagination: IPaginationOption;
    readonly search: string;
}
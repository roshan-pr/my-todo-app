import { Model } from '@nozbe/watermelondb';
import { field } from '@nozbe/watermelondb/decorators';

export default class Todo extends Model {
    static table = 'todos';

    @field('title') title!: string;
    @field('is_complete') isComplete!: boolean;
    @field('created_at') createdAt!: number;
}
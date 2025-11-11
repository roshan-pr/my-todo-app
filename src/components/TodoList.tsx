import { Q } from '@nozbe/watermelondb';
import { withObservables } from '@nozbe/watermelondb/react';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { database } from '../database';
import Todo from '../database/models/Todo';

interface TodoListProps {
    todos: Todo[];
}

const TodoListComponent: React.FC<TodoListProps> = ({ todos }) => {
    const [updateTrigger, setUpdateTrigger] = useState(0);

    async function toggleTodo(item: Todo) {
        // Optimistically update the UI immediately
        setUpdateTrigger(prev => prev + 1);

        await database.write(async () => {
            await item.update((todo) => {
                todo.isComplete = !todo.isComplete;
            });
        });
    }

    async function removeTodo(item: Todo) {
        // Optimistically update the UI immediately
        setUpdateTrigger(prev => prev + 1);

        await database.write(async () => {
            await item.markAsDeleted();
        });
    }

    const renderTodo = ({ item }: { item: Todo }) => (
        <View style={styles.todoItem}>
            <TouchableOpacity
                style={styles.todoContent}
                onPress={() => toggleTodo(item)}
            >
                <Text style={[
                    styles.todoText,
                    item.isComplete && styles.completedText
                ]}>
                    {item.title}
                </Text>
                <Text style={styles.dateText}>
                    {new Date(item.createdAt).toLocaleDateString()}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => removeTodo(item)}
                style={styles.deleteButton}
            >
                <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
        </View>
    );

    // Create a unique key that changes when any todo's completion state changes
    // Include updateTrigger to force immediate rerender on toggle
    const extraData = useMemo(() => {
        return `${updateTrigger}-${todos.map(todo => `${todo.id}-${todo.isComplete}`).join(',')}`;
    }, [todos, updateTrigger]);

    if (todos.length === 0) {
        return (
            <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No todos yet!</Text>
                <Text style={styles.emptySubtext}>Add your first todo above</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={todos}
            keyExtractor={(item) => item.id}
            renderItem={renderTodo}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            extraData={extraData}
        />
    );
};

// Enhanced the observables to sort by creation date and filter out deleted items
const enhance = withObservables([], () => ({
    todos: database.collections
        .get<Todo>('todos')
        .query(
            Q.where('_status', Q.notEq('deleted')),
            Q.sortBy('created_at', Q.desc)
        )
        .observe(),
}));

export const TodoList = enhance(TodoListComponent);

const styles = StyleSheet.create({
    list: {
        flex: 1,
    },
    listContent: {
        padding: 16,
    },
    todoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: 'white',
        marginBottom: 8,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    todoContent: {
        flex: 1,
        marginRight: 12,
    },
    todoText: {
        fontSize: 16,
        color: '#333',
        marginBottom: 4,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    dateText: {
        fontSize: 12,
        color: '#666',
    },
    deleteButton: {
        backgroundColor: '#ff4444',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    deleteText: {
        color: 'white',
        fontWeight: '600',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    emptyText: {
        fontSize: 18,
        color: '#666',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#999',
    },
});
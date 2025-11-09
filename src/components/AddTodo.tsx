import React, { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import { database } from '../database';
import Todo from '../database/models/Todo';

export const AddTodo: React.FC<{ onAdded?: () => void }> = ({ onAdded }) => {
    const [text, setText] = useState('');

    async function add() {
        if (!text.trim()) return;

        await database.write(async () => {
            const todosCollection = database.collections.get<Todo>('todos');
            await todosCollection.create((todo) => {
                todo.title = text.trim();
                todo.isComplete = false;
                todo.createdAt = Date.now();
            });
        });

        setText('');
        onAdded?.();
    }

    return (
        <View style={styles.row}>
            <TextInput
                style={styles.input}
                placeholder="Add new todo"
                value={text}
                onChangeText={setText}
                returnKeyType="done"
                onSubmitEditing={add}
            />
            <Button title="Add" onPress={add} />
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: 'white',
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    input: {
        flex: 1,
        marginRight: 12,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        padding: 8,
        fontSize: 16,
    },
});
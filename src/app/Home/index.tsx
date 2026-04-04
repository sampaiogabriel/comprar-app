import { View, Image, TouchableOpacity, Text, FlatList } from 'react-native';
import { useState } from 'react';
import { styles } from './styles';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Filter } from '@/components/Filter';
import { FilterStatus } from '@/types/FilterStatus';
import { Item } from '@/components/Item';

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];

const ITEMS = [
  {
    id: '1',
    status: FilterStatus.DONE,
    description: 'Comprar 1 pacote de café',
  },
  {
    id: '2',
    status: FilterStatus.PENDING,
    description: 'Comprar 2 pacote de arroz',
  },
  {
    id: '3',
    status: FilterStatus.DONE,
    description: 'Comprar ovos',
  },
];

export function Home() {
  const [filter, setFilter] = useState(FilterStatus.PENDING);

  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require('@/assets/logo.png')} />

      <View style={styles.form}>
        <Input placeholder="O que você precisa comprar?" />
        <Button title="Entrar" />
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map(status => (
            <Filter
              key={status}
              status={status}
              isActive={status === filter}
              onPress={() => setFilter(status)}
            />
          ))}

          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={ITEMS}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={() => (
            <Text style={styles.empty}>Nenhum item aqui</Text>
          )}
          renderItem={({ item }) => (
            <Item
              data={item}
              onStatus={() => console.log('show status')}
              onRemove={() => console.log('on removing')}
            />
          )}
        />
      </View>
    </View>
  );
}

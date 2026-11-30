import { Text, View, Pressable, StyleSheet } from 'react-native';

import { MaterialIcons } from '@expo/vector-icons';

import { Book } from '../types/Book';

import { COLORS } from '../constants/colors';

type BookCardProps = {
  book: Book;
  isUpdating: boolean;
  isDeleting: boolean;
  onToggleRead: (book: Book) => void;
  onDelete: (book: Book) => void;
  onEdit: (book: Book) => void;
};

export default function BookCard({
  book,
  isUpdating,
  isDeleting,
  onToggleRead,
  onDelete,
  onEdit,
}: BookCardProps) {
  const readStatus = book.isRead ? 'Lido' : 'Não lido';

  return (
    <View style={styles.card}>
      <Text style={styles.bookTitle}>📖 {book.title}</Text>
      <Text style={styles.author}>{book.author}</Text>

      <View style={styles.footer}>
        <Pressable
          onPress={() => onToggleRead(book)}
          disabled={isUpdating}
          style={({ pressed }) => [
            styles.badge,
            book.isRead ? styles.badgeRead : styles.badgeUnread,
            pressed && styles.pressed,
          ]}>
          <Text
            style={[
              styles.badgeText,
              book.isRead ? styles.badgeTextRead : styles.badgeTextUnread,
            ]}>
            {isUpdating ? (
              <MaterialIcons
                name="more-horiz"
                size={18}
                color={book.isRead ? COLORS.success : COLORS.warning}
              />
            ) : (
              readStatus
            )}
          </Text>
        </Pressable>
        <View style={styles.actions}>
          <Pressable
            onPress={() => onEdit(book)}
            style={({ pressed }) => [
              styles.editButton,
              pressed && styles.pressed,
            ]}>
            <MaterialIcons name="edit" size={18} color={COLORS.primary} />
          </Pressable>
          <Pressable
            onPress={() => onDelete(book)}
            disabled={isDeleting}
            style={({ pressed }) => [
              styles.deleteButton,
              pressed && styles.pressed,
            ]}>
            <MaterialIcons
              name={isDeleting ? 'more-horiz' : 'delete-outline'}
              size={18}
              color={COLORS.danger}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: COLORS.black,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },

  author: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },

  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    height: 36,
    justifyContent: 'center',
  },

  badgeRead: {
    backgroundColor: COLORS.successBg,
  },

  badgeUnread: {
    backgroundColor: COLORS.warningBg,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },

  badgeTextRead: {
    color: COLORS.success,
  },

  badgeTextUnread: {
    color: COLORS.warning,
  },

  footer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  actions: {
    flexDirection: 'row',
    gap: 8,
  },

  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryBg,
    justifyContent: 'center',
    alignItems: 'center',
  },

  deleteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.dangerBg,
    justifyContent: 'center',
    alignItems: 'center',
  },

  pressed: {
    opacity: 0.7,
  },
});

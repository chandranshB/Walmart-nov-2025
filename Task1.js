import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

public class PowerOfTwoMaxHeap<T extends Comparable<T>> {

    private final List<T> heap;
    private final int numChildren;

    public PowerOfTwoMaxHeap(int childExponent) {
        if (childExponent < 0 || childExponent >= 31) {
            throw new IllegalArgumentException(
                "Child exponent must be between 0 and 30."
            );
        }
        this.numChildren = 1 << childExponent;
        this.heap = new ArrayList<>();
    }

    public void insert(T value) {
        heap.add(value);
        siftUp(heap.size() - 1);
    }

    public T popMax() {
        if (isEmpty()) {
            throw new NoSuchElementException("Heap is empty.");
        }

        T maxValue = heap.get(0);
        T lastElement = heap.remove(heap.size() - 1);

        if (!heap.isEmpty()) {
            heap.set(0, lastElement);
            siftDown(0);
        }

        return maxValue;
    }

    public T peekMax() {
        if (isEmpty()) {
            throw new NoSuchElementException("Heap is empty.");
        }
        return heap.get(0);
    }

    public boolean isEmpty() {
        return heap.isEmpty();
    }

    public int size() {
        return heap.size();
    }

    private void siftUp(int index) {
        int currentIndex = index;
        T valueToSift = heap.get(currentIndex);

        while (currentIndex > 0) {
            int parentIndex = getParentIndex(currentIndex);
            T parentValue = heap.get(parentIndex);

            if (valueToSift.compareTo(parentValue) > 0) {
                heap.set(currentIndex, parentValue);
                currentIndex = parentIndex;
            } else {
                break;
            }
        }
        heap.set(currentIndex, valueToSift);
    }

    private void siftDown(int index) {
        int currentIndex = index;
        T valueToSift = heap.get(currentIndex);
        int heapSize = heap.size();

        while (getFirstChildIndex(currentIndex) < heapSize) {
            int largestChildIndex = findLargestChildIndex(currentIndex);
            T largestChildValue = heap.get(largestChildIndex);

            if (valueToSift.compareTo(largestChildValue) < 0) {
                heap.set(currentIndex, largestChildValue);
                currentIndex = largestChildIndex;
            } else {
                break;
            }
        }
        heap.set(currentIndex, valueToSift);
    }

    private int findLargestChildIndex(int parentIndex) {
        int firstChildIndex = getFirstChildIndex(parentIndex);
        int lastPossibleChildIndex = firstChildIndex + numChildren - 1;
        int lastActualChildIndex = Math.min(lastPossibleChildIndex, heap.size() - 1);

        int largestChildIndex = firstChildIndex;
        T largestChildValue = heap.get(largestChildIndex);

        for (int i = firstChildIndex + 1; i <= lastActualChildIndex; i++) {
            T currentChildValue = heap.get(i);
            if (currentChildValue.compareTo(largestChildValue) > 0) {
                largestChildValue = currentChildValue;
                largestChildIndex = i;
            }
        }
        return largestChildIndex;
    }

    private int getParentIndex(int childIndex) {
        return (childIndex - 1) / numChildren;
    }

    private int getFirstChildIndex(int parentIndex) {
        return (numChildren * parentIndex) + 1;
    }
}
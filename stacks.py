class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class Stacks:
    def __init__(self):
        self.top = None

    def push(self, data):
        new_node = Node(data)
        if self.top:
            new_node.next = self.top
        self.top = new_node

    def pop(self):
        if self.top:
            popped_node = self.top
            self.top = self.top.next
            popped_node.next = None
            return popped_node.data

    def peek(self):
        if self.top:
            return self.top.data
        else:
            return None

    def print(self):
        result = []
        current_node = self.top

        while current_node:
            result.append(current_node.data)
            print(current_node.data)
            current_node = current_node.next
        return result

        

if __name__ == "__main__":
    I = Stacks()
    for data in [10,20,30,40]:
        I.push(data)
    I.pop()
    I.print()
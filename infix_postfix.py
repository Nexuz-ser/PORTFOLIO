import stacks

def precedence(op):
    if op in ('+', '-'):
        return 1
    if op in ('*', '/'):
        return 2
    if op in ('^'):
        return 3
    return 0

def infix_to_postfix(expression):
    ops = stacks.Stacks()
    output = []

    for token in expression:
        if token.isalnum():
            output.append(token)
        elif token == '(':
            ops.push(token)
        elif token == ')':
            while ops.peek() != '(' and ops.peek() is not None:
                output.append(ops.pop())
            ops.pop()
        else:
            while ops.peek() is not None and precedence(ops.peek()) >= precedence(token):
                output.append(ops.pop())
            ops.push(token)

    while ops.peek() is not None:
        output.append(ops.pop())

    return ''.join(output)
# Calculator · PY
#!/usr/bin/env python3
"""
Scientific Calculator
A command-line calculator supporting basic arithmetic plus scientific functions.
"""
 
import math
 
 
def show_menu():
    print("\n" + "=" * 40)
    print("       SCIENTIFIC CALCULATOR")
    print("=" * 40)
    print(" Basic:     +   -   *   /   %   **")
    print(" Functions: sqrt, sin, cos, tan, log,")
    print("            ln, exp, fact, abs, inv")
    print(" Constants: pi, e")
    print(" Type 'menu' to see this again, 'q' to quit")
    print("=" * 40)
 
 
def get_number(prompt="Enter a number: "):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print("Invalid number. Try again.")
 
 
def basic_operation(op):
    a = get_number("Enter first number: ")
    b = get_number("Enter second number: ")
    try:
        if op == "+":
            return a + b
        elif op == "-":
            return a - b
        elif op == "*":
            return a * b
        elif op == "/":
            return a / b
        elif op == "%":
            return a % b
        elif op == "**":
            return a ** b
    except ZeroDivisionError:
        return "Error: division by zero"
 
 
def scientific_operation(op):
    try:
        if op == "sqrt":
            n = get_number("Enter number: ")
            if n < 0:
                return "Error: negative number"
            return math.sqrt(n)
        elif op == "sin":
            n = get_number("Enter angle in degrees: ")
            return math.sin(math.radians(n))
        elif op == "cos":
            n = get_number("Enter angle in degrees: ")
            return math.cos(math.radians(n))
        elif op == "tan":
            n = get_number("Enter angle in degrees: ")
            return math.tan(math.radians(n))
        elif op == "log":
            n = get_number("Enter number: ")
            return math.log10(n)
        elif op == "ln":
            n = get_number("Enter number: ")
            return math.log(n)
        elif op == "exp":
            n = get_number("Enter exponent (e^x): ")
            return math.exp(n)
        elif op == "fact":
            n = get_number("Enter a non-negative integer: ")
            if n < 0 or n != int(n):
                return "Error: must be a non-negative integer"
            return math.factorial(int(n))
        elif op == "abs":
            n = get_number("Enter number: ")
            return abs(n)
        elif op == "inv":
            n = get_number("Enter number: ")
            return 1 / n
    except ValueError as e:
        return f"Error: {e}"
    except ZeroDivisionError:
        return "Error: division by zero"
 
 
def main():
    show_menu()
    basic_ops = {"+", "-", "*", "/", "%", "**"}
    sci_ops = {"sqrt", "sin", "cos", "tan", "log", "ln", "exp", "fact", "abs", "inv"}
    constants = {"pi": math.pi, "e": math.e}
 
    while True:
        choice = input("\nEnter operation (or 'menu'/'q'): ").strip().lower()
 
        if choice == "q":
            print("Goodbye!")
            break
        elif choice == "menu":
            show_menu()
        elif choice in basic_ops:
            result = basic_operation(choice)
            print(f"Result: {result}")
        elif choice in sci_ops:
            result = scientific_operation(choice)
            print(f"Result: {result}")
        elif choice in constants:
            print(f"{choice} = {constants[choice]}")
        else:
            print("Unknown operation. Type 'menu' to see available options.")
 
 
if __name__ == "__main__":
    main()
 
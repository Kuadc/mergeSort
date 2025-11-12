

import numpy as np

def mergesort(arreglo, primero, ultimo):
    central=0
    if (primero < ultimo):
      central = int((primero+ultimo)/2)

      mergesort(arreglo, primero, central);
      mergesort(arreglo, central+1, ultimo);
      merge(arreglo, primero, central, ultimo);
    
  
def merge(a, izq, medio, der):
    
    tmp = np.zeros(len(a), dtype=int)

    x = izq
    z = izq
    y = medio+1


    while x<=medio and y<=der:
            
        if (a[x] <= a[y]):
            tmp[z] = a[x]
            x+=1
            z+=1
        else:
            tmp[z] = a[y]
            y+=1
            z+=1
    
    # bucle para mover elementos que quedan de sublistas
    while (x <= medio):
          tmp[z] = a[x]
          x+=1
          z+=1
          
    while (y <= der):
          tmp[z] = a[y]
          z+=1
          y+=1
    
    # La asignación
    a[izq : der + 1] = tmp[izq : der + 1]
    
    
    


# --- Pruebas para ejecutar el código ---
if __name__ == "__main__":
    
    arr = np.array([38, 27, 43, 3, 9, 82, 10])
    mergesort(arr,0,len(arr)-1)
    print(arr)




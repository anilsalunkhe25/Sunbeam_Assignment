// find max of 3 numbers
public class code03 {
    public static void main(String[] args) {
        int a = 10;
        int b = 20;
        int c = 30;

        if(a>b){
            if (a>c) {
                System.out.println("A is largest number");
            }

            if (b>c) {
                System.out.println("B is largest number");
            }
        }else{
            System.out.println("c is largest number");
        }
    }
}
